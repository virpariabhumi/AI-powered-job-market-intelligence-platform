import inspect
import io
import json
import math
import re
import sys
from pathlib import Path
from typing import Any, Dict, List, Optional

from fastapi import FastAPI, File, Form, HTTPException, Query, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

# Ensure project root is importable so Bhumi's `src` intelligence layer works seamlessly
PROJECT_ROOT = Path(__file__).resolve().parents[1]
if str(PROJECT_ROOT) not in sys.path:
    sys.path.insert(0, str(PROJECT_ROOT))

from src.market_saturation import get_saturation_level  # noqa: E402
from src.role_standardization import standardize_role  # noqa: E402
from src.skill_demand import get_analyzer  # noqa: E402
from src.skill_extraction import extract_skills, get_extractor  # noqa: E402
from src.skill_gap import get_skill_gap  # noqa: E402
from src.skill_graph import get_companion_skills  # noqa: E402

DATA_DIR = PROJECT_ROOT / "data"
SKILLS_DATA_DIR = DATA_DIR / "skills"

# Backwards-compatible aliases if any client passes legacy role IDs
ROLE_ALIASES = {
    "ds_ai": "Data Scientist",
    "fullstack": "Full Stack Developer",
    "cloud_devops": "DevOps / Cloud Engineer",
}

ROLE_DESCRIPTIONS = {
    "Business Analyst": "Translates business requirements into SQL/BI insights, KPI dashboards, and stakeholder recommendations.",
    "Digital Marketing Specialist": "Drives growth campaigns, SEO/SEM analytics, conversion funnels, and customer acquisition insights.",
    "Data Scientist": "Analyzes high-volume data, builds predictive ML/NLP models, and turns patterns into business decisions.",
    "Software Engineer": "Designs, develops, tests, and maintains scalable software applications and core backend/frontend systems.",
    "Data Analyst": "Cleans datasets, writes analytical SQL/Python queries, and creates executive Power BI / Tableau reports.",
    "QA / Test Engineer": "Builds automated test suites, validates API/UI reliability, and ensures regression-free software releases.",
    "Data Engineer": "Constructs reliable ETL/ELT data pipelines, cloud data warehouses, and distributed Spark workflows.",
    "Machine Learning Engineer": "Productionizes ML/deep learning models, builds inference APIs, and scales MLOps pipelines.",
    "Product Manager": "Defines product strategy, prioritizes user-centric roadmaps, and aligns engineering and business goals.",
    "Project Manager": "Coordinates Agile delivery, manages sprint milestones, mitigates risk, and aligns cross-functional teams.",
    "Backend Developer": "Architects REST/GraphQL APIs, relational/NoSQL schemas, authentication, and high-throughput microservices.",
    "Full Stack Developer": "Builds end-to-end web experiences across modern React/TypeScript UIs and scalable backend services.",
    "Mobile App Developer": "Creates responsive Android/iOS applications with clean state management and offline-ready APIs.",
    "DevOps / Cloud Engineer": "Automates CI/CD pipelines, manages Docker/Kubernetes clusters, and provisions resilient cloud infrastructure.",
    "Frontend Developer": "Crafts accessible, high-performance user interfaces with React, JavaScript, TypeScript, and modern CSS.",
    "Cybersecurity Analyst": "Monitors threats, audits application security, hardens cloud networks, and automates incident response.",
}


def _load_json(path: Path, default: Any) -> Any:
    if not path.exists():
        return default
    with open(path, "r", encoding="utf-8") as f:
        return json.load(f)


def resolve_role_name(raw_role: Optional[str]) -> str:
    """Resolves legacy IDs, case-insensitive role names, or raw titles to a canonical role."""
    if not raw_role:
        return "Data Scientist"

    cleaned = raw_role.strip()
    if cleaned in ROLE_ALIASES:
        return ROLE_ALIASES[cleaned]

    canonical_roles = _load_json(DATA_DIR / "canonical_roles.json", [])
    role_names = [item["role"] for item in canonical_roles]
    for name in role_names:
        if name.lower() == cleaned.lower():
            return name

    standardized = standardize_role(cleaned)
    if standardized in role_names:
        return standardized

    return "Data Scientist"


_fastapi_kwargs: Dict[str, Any] = {
    "title": "SkillOrbit — AI-Powered Job Market Intelligence API",
    "description": "FastAPI backend connecting Bhumi's Data/NLP Intelligence layer to the SkillOrbit React frontend.",
    "version": "1.0.0",
}
if "telemetry" in inspect.signature(FastAPI.__init__).parameters:
    _fastapi_kwargs["telemetry"] = {
        "tracing": False,
        "metrics": False,
        "logs": False,
        "operation_spans": False,
    }

app = FastAPI(**_fastapi_kwargs)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://localhost:4173",
        "http://127.0.0.1:4173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ---------------------------------------------------------------------------
# Request Schemas
# ---------------------------------------------------------------------------
class ExtractSkillsRequest(BaseModel):
    text: str = Field(..., description="Raw job description or resume text")


class SkillGapRequest(BaseModel):
    user_skills: List[str] = Field(default_factory=list)
    target_role: str = Field(default="Data Scientist")


class ChatRequest(BaseModel):
    message: str = Field(..., min_length=1, max_length=1000)
    target_role: Optional[str] = Field(default=None)


class ResumeTextRequest(BaseModel):
    text: str = Field(..., min_length=1)
    target_role: str = Field(default="Data Scientist")
    file_name: Optional[str] = Field(default="Resume_Text_Input.txt")


# ---------------------------------------------------------------------------
# Helpers for Resume Parsing, Graph Layout, & Project Blueprint Generation
# ---------------------------------------------------------------------------
def _extract_text_from_upload(filename: str, raw_bytes: bytes) -> str:
    lower_name = (filename or "").lower()
    if lower_name.endswith(".pdf"):
        try:
            from pypdf import PdfReader

            reader = PdfReader(io.BytesIO(raw_bytes))
            pages_text = [page.extract_text() or "" for page in reader.pages]
            return "\n".join(pages_text).strip()
        except Exception as exc:
            raise HTTPException(
                status_code=400,
                detail=f"Could not read PDF file '{filename}': {exc}",
            ) from exc

    if lower_name.endswith(".docx"):
        try:
            from docx import Document

            doc = Document(io.BytesIO(raw_bytes))
            parts = [p.text for p in doc.paragraphs if p.text]
            for table in doc.tables:
                for row in table.rows:
                    parts.append(" ".join(cell.text for cell in row.cells if cell.text))
            return "\n".join(parts).strip()
        except Exception as exc:
            raise HTTPException(
                status_code=400,
                detail=f"Could not read DOCX file '{filename}': {exc}",
            ) from exc

    # Fallback for .txt / plain text files
    return raw_bytes.decode("utf-8", errors="ignore").strip()


def _build_project_blueprints(
    role: str,
    target_skills: List[str],
    role_skills_data: List[Dict[str, Any]],
    saturation_map: Dict[str, Dict[str, Any]],
) -> List[Dict[str, Any]]:
    """
    Generates tailored, actionable project blueprints grounded in real missing/high-leverage skills
    and co-occurring companion technologies from Bhumi's skill graph.
    """
    if not target_skills:
        # Pick top low/medium saturation skills from the role's demand table
        low_or_med = [
            s["skill"]
            for s in role_skills_data
            if saturation_map.get(s["skill"], {}).get("level", "Medium") in ("Low", "Medium")
        ]
        target_skills = low_or_med[:4] if low_or_med else [s["skill"] for s in role_skills_data[:4]]

    # Deduplicate while preserving order
    seen = set()
    ordered_skills: List[str] = []
    for sk in target_skills:
        if sk and sk not in seen:
            seen.add(sk)
            ordered_skills.append(sk)

    blueprints: List[Dict[str, Any]] = []
    chunk_size = 2
    chunks = [ordered_skills[i : i + chunk_size] for i in range(0, min(len(ordered_skills), 6), chunk_size)]

    for idx, group in enumerate(chunks, start=1):
        primary_skill = group[0]
        companions = get_companion_skills(primary_skill, top_n=4)
        companion_names = [c["skill"] for c in companions if c["skill"] not in group][:3]
        stack = list(dict.fromkeys([*group, *companion_names]))[:5]
        sat_info = saturation_map.get(primary_skill, get_saturation_level(primary_skill))
        sat_level = sat_info.get("level", "Medium")
        demand_entry = next((r for r in role_skills_data if r["skill"].lower() == primary_skill.lower()), None)
        demand_pct = demand_entry["role_demand_pct"] if demand_entry else None

        gap_label = " + ".join(group)
        if idx == 1:
            title = f"Production {role} Pipeline with {gap_label}"
            difficulty = "Intermediate"
            timeline = "10–14 days"
            description = (
                f"Build an end-to-end {role} portfolio system centered on {gap_label} paired with "
                f"{', '.join(companion_names[:2]) if companion_names else 'clean modular architecture'}. "
                f"Designed to directly bridge your highest-priority gap"
                + (f" ({demand_pct}% of {role} job postings require {primary_skill})." if demand_pct else ".")
            )
        elif idx == 2:
            title = f"Interactive {primary_skill} Analytics & Automation Workbench"
            difficulty = "Beginner-Intermediate"
            timeline = "7–10 days"
            description = (
                f"Create a measurable, user-facing {role} project showcasing {gap_label} "
                f"alongside automated evaluation and clean documentation. Highlights {sat_level.lower()}-saturation "
                f"differentiator skills recruiters actively filter for."
            )
        else:
            title = f"Scalable {role} Capstone Integrating {gap_label}"
            difficulty = "Intermediate-Advanced"
            timeline = "14 days"
            description = (
                f"Combine {gap_label} with automated tests and reproducible deployment scripts "
                f"to demonstrate real-world {role} readiness on GitHub."
            )

        deliverables = [
            f"Implement core {primary_skill} module with clean, modular source code and sample dataset/inputs",
            f"Integrate {group[1] if len(group) > 1 else (companion_names[0] if companion_names else 'automated validation')} with reproducible setup instructions",
            f"Publish README with architecture diagram, benchmark metrics, and live screenshots for {role} reviewers",
        ]

        blueprints.append(
            {
                "id": f"proj-{idx}-{primary_skill.lower().replace(' ', '-')}",
                "title": title,
                "targetedGap": gap_label,
                "difficulty": difficulty,
                "timeline": timeline,
                "description": description,
                "tags": stack,
                "deliverables": deliverables,
                "saturationLevel": sat_level,
                "demandPct": demand_pct,
            }
        )

    return blueprints


def _compute_resume_analysis(
    resume_text: str,
    target_role: str,
    file_name: str,
    file_size_label: str,
) -> Dict[str, Any]:
    extractor = get_extractor()
    categorized = extractor.extract_skills_with_categories(resume_text)
    extracted_names = [item["skill"] for item in categorized]

    gap_result = get_skill_gap(extracted_names, target_role)
    role_skill_demand = _load_json(SKILLS_DATA_DIR / "role_skill_demand.json", {})
    saturation_map = _load_json(SKILLS_DATA_DIR / "market_saturation.json", {})
    role_skills = role_skill_demand.get(target_role, [])

    # Build verified skills list with empirical demand context
    role_demand_lookup = {item["skill"]: item for item in role_skills}
    detected_skills = []
    for item in categorized:
        sk = item["skill"]
        cat = item["category"]
        role_info = role_demand_lookup.get(sk)
        if role_info:
            strength = "Core Match" if role_info["role_demand_pct"] >= 35 else "Relevant"
            context = f"{cat} • Appears in {role_info['role_demand_pct']}% of {target_role} postings"
        else:
            strength = "Transferable"
            context = f"{cat} • Detected via NLP taxonomy"
        detected_skills.append(
            {
                "name": sk,
                "category": cat,
                "strength": strength,
                "context": context,
            }
        )

    # Build missing critical skills list directly from Bhumi's get_skill_gap()
    missing_skills = []
    for m in gap_result.get("missing_skills", []):
        missing_skills.append(
            {
                "name": m["skill"],
                "category": m["category"],
                "priority": m["priority"],
                "saturation": m.get("saturation_level", "Medium"),
                "roleDemandPct": m["role_demand_pct"],
                "reason": f"Required in {m['role_demand_pct']}% of {target_role} jobs ({m['postings_count']} postings) • {m.get('saturation_level', 'Medium')} saturation",
                "recommendation": m.get("saturation_recommendation", ""),
            }
        )

    # Category-level benchmark comparison (Your Resume vs Role Market Expectation)
    acquired_by_cat: Dict[str, int] = {}
    for item in categorized:
        acquired_by_cat[item["category"]] = acquired_by_cat.get(item["category"], 0) + 1

    role_cat_totals: Dict[str, int] = {}
    role_cat_demand_sum: Dict[str, float] = {}
    for r in role_skills:
        c = r["category"]
        role_cat_totals[c] = role_cat_totals.get(c, 0) + 1
        role_cat_demand_sum[c] = role_cat_demand_sum.get(c, 0.0) + float(r["role_demand_pct"])

    category_comparison = []
    for cat, total_in_role in sorted(
        role_cat_totals.items(),
        key=lambda kv: role_cat_demand_sum.get(kv[0], 0.0),
        reverse=True,
    )[:5]:
        user_count = acquired_by_cat.get(cat, 0)
        resume_pct = min(100, round((user_count / max(total_in_role, 1)) * 100))
        avg_market = round(role_cat_demand_sum[cat] / max(total_in_role, 1))
        market_pct = min(100, max(45, avg_market + 30))
        category_comparison.append(
            {
                "category": cat,
                "resume": resume_pct,
                "market": market_pct,
            }
        )

    # Compute heuristic ATS Readability index from extracted text structure
    word_count = len(re.findall(r"\w+", resume_text))
    section_hits = sum(
        1
        for kw in ("experience", "education", "skills", "projects", "summary", "certifications")
        if kw in resume_text.lower()
    )
    ats_score = min(98, max(55, 58 + min(22, word_count // 25) + section_hits * 3))

    missing_names = [m["name"] for m in missing_skills[:4]]
    recommended_projects = _build_project_blueprints(
        target_role,
        missing_names,
        role_skills,
        saturation_map,
    )

    return {
        "fileName": file_name,
        "fileSize": file_size_label,
        "roleTarget": target_role,
        "matchScore": round(float(gap_result.get("match_percentage", 0.0))),
        "readinessVerdict": gap_result.get("readiness_verdict", ""),
        "atsReadability": f"{ats_score}%",
        "wordCount": word_count,
        "detectedSkills": detected_skills,
        "missingSkills": missing_skills,
        "categoryComparison": category_comparison,
        "recommendedProjects": recommended_projects,
    }


# ---------------------------------------------------------------------------
# API Endpoints
# ---------------------------------------------------------------------------
@app.get("/api/health")
def api_health() -> Dict[str, Any]:
    canonical_roles = _load_json(DATA_DIR / "canonical_roles.json", [])
    saturation_map = _load_json(SKILLS_DATA_DIR / "market_saturation.json", {})
    analyzer = get_analyzer()
    return {
        "status": "ok",
        "total_jobs_analyzed": analyzer.total_jobs,
        "total_roles": len(canonical_roles),
        "total_skills": len(saturation_map),
    }


@app.get("/api/roles")
def api_get_roles() -> Dict[str, Any]:
    canonical_roles = _load_json(DATA_DIR / "canonical_roles.json", [])
    role_skill_demand = _load_json(SKILLS_DATA_DIR / "role_skill_demand.json", {})
    category_demand = _load_json(SKILLS_DATA_DIR / "category_demand.json", [])
    analyzer = get_analyzer()

    total_role_postings = sum(r["postings_count"] for r in canonical_roles) or 1
    roles = []
    for entry in canonical_roles:
        role_name = entry["role"]
        count = entry["postings_count"]
        top_role_skills = role_skill_demand.get(role_name, [])[:5]
        roles.append(
            {
                "id": role_name,
                "name": role_name,
                "postings_count": count,
                "share_pct": round((count / total_role_postings) * 100, 1),
                "summary": ROLE_DESCRIPTIONS.get(
                    role_name,
                    f"Analyzes skill demand, saturation, and career gaps for {role_name} roles.",
                ),
                "top_skills_preview": [s["skill"] for s in top_role_skills],
            }
        )

    return {
        "total_jobs_analyzed": analyzer.total_jobs,
        "jobs_with_skills": analyzer.jobs_with_skills,
        "roles": roles,
        "categories": category_demand,
    }


@app.get("/api/overview")
def api_get_overview(role: Optional[str] = Query(default="Data Scientist")) -> Dict[str, Any]:
    canonical_role = resolve_role_name(role)
    canonical_roles = _load_json(DATA_DIR / "canonical_roles.json", [])
    role_skill_demand = _load_json(SKILLS_DATA_DIR / "role_skill_demand.json", {})
    overall_demand = _load_json(SKILLS_DATA_DIR / "overall_skill_demand.json", [])
    category_demand = _load_json(SKILLS_DATA_DIR / "category_demand.json", [])
    saturation_map = _load_json(SKILLS_DATA_DIR / "market_saturation.json", {})
    analyzer = get_analyzer()

    role_entry = next((r for r in canonical_roles if r["role"] == canonical_role), None)
    role_postings = role_entry["postings_count"] if role_entry else 0
    role_skills = role_skill_demand.get(canonical_role, [])

    enriched_skills = []
    for item in role_skills:
        sat = saturation_map.get(item["skill"], {})
        enriched_skills.append(
            {
                **item,
                "saturation_score": sat.get("saturation_score", 0.0),
                "saturation_level": sat.get("level", "Medium"),
            }
        )

    return {
        "role": canonical_role,
        "summary": ROLE_DESCRIPTIONS.get(canonical_role, ""),
        "role_postings_count": role_postings,
        "total_jobs_analyzed": analyzer.total_jobs,
        "jobs_with_skills": analyzer.jobs_with_skills,
        "top_skills": enriched_skills,
        "overall_top_skills": overall_demand[:10],
        "category_demand": category_demand,
    }


@app.post("/api/extract-skills")
def api_extract_skills(payload: ExtractSkillsRequest) -> Dict[str, Any]:
    skills = extract_skills(payload.text)
    categorized = get_extractor().extract_skills_with_categories(payload.text)
    return {
        "extracted_skills": skills,
        "categorized_skills": categorized,
    }


@app.get("/api/skills/companions")
def api_companion_skills(
    skill: str = Query(..., min_length=1),
    top_n: int = Query(default=5, ge=1, le=20),
) -> Dict[str, Any]:
    return {
        "seed_skill": skill,
        "companions": get_companion_skills(skill, top_n),
    }


@app.get("/api/skills/saturation")
def api_skill_saturation(skill: str = Query(..., min_length=1)) -> Dict[str, Any]:
    return get_saturation_level(skill)


@app.get("/api/saturation")
def api_role_saturation(
    role: Optional[str] = Query(default="Data Scientist"),
    scope: str = Query(default="role"),
) -> Dict[str, Any]:
    canonical_role = resolve_role_name(role)
    role_skill_demand = _load_json(SKILLS_DATA_DIR / "role_skill_demand.json", {})
    saturation_map = _load_json(SKILLS_DATA_DIR / "market_saturation.json", {})

    skills_list = []
    if scope == "all":
        for skill_name, sat in saturation_map.items():
            level = sat.get("level", "Medium")
            status = "warning" if level == "High" else "opportunity" if level == "Low" else "neutral"
            skills_list.append(
                {
                    "name": skill_name,
                    "category": sat.get("category", "General"),
                    "demandScore": sat.get("saturation_score", 0.0),
                    "roleDemandPct": None,
                    "postingsCount": sat.get("postings_count", 0),
                    "rolesCovered": sat.get("roles_covered", 0),
                    "level": level,
                    "status": status,
                    "saturation": f"{level} Saturation ({sat.get('saturation_score', 0)}/100)",
                    "ratio": f"{sat.get('postings_count', 0)} postings across {sat.get('roles_covered', 0)} roles",
                    "explanation": sat.get("explanation", ""),
                    "recommendation": sat.get("recommendation", ""),
                }
            )
        skills_list.sort(key=lambda x: x["postingsCount"], reverse=True)
    else:
        role_skills = role_skill_demand.get(canonical_role, [])
        for item in role_skills:
            skill_name = item["skill"]
            sat = saturation_map.get(skill_name, get_saturation_level(skill_name))
            level = sat.get("level", "Medium")
            status = "warning" if level == "High" else "opportunity" if level == "Low" else "neutral"
            skills_list.append(
                {
                    "name": skill_name,
                    "category": item.get("category", sat.get("category", "General")),
                    "demandScore": round(float(item.get("role_demand_pct", 0.0)), 1),
                    "saturationScore": sat.get("saturation_score", 0.0),
                    "postingsCount": item.get("postings_count", sat.get("postings_count", 0)),
                    "rolesCovered": sat.get("roles_covered", 0),
                    "level": level,
                    "status": status,
                    "saturation": f"{level} Saturation ({sat.get('saturation_score', 0)}/100)",
                    "ratio": f"{item.get('postings_count', 0)} {canonical_role} jobs • {sat.get('roles_covered', 0)} roles",
                    "explanation": sat.get("explanation", ""),
                    "recommendation": sat.get("recommendation", ""),
                }
            )

    return {
        "role": canonical_role,
        "scope": scope,
        "skills": skills_list,
    }


@app.get("/api/skill-graph")
def api_skill_graph(
    role: Optional[str] = Query(default="Data Scientist"),
    center_skill: Optional[str] = Query(default=None),
) -> Dict[str, Any]:
    canonical_role = resolve_role_name(role)
    role_skill_demand = _load_json(SKILLS_DATA_DIR / "role_skill_demand.json", {})
    graph_data = _load_json(SKILLS_DATA_DIR / "skill_graph.json", {"nodes": [], "links": []})

    all_nodes_map = {n["id"]: n for n in graph_data.get("nodes", [])}
    role_skills = role_skill_demand.get(canonical_role, [])

    # Pick focused skills: if center_skill is specified, anchor on it + top companions; otherwise role top skills
    if center_skill and center_skill in all_nodes_map:
        companions = get_companion_skills(center_skill, top_n=7)
        focus_ids = [center_skill] + [c["skill"] for c in companions if c["skill"] in all_nodes_map]
    else:
        focus_ids = [s["skill"] for s in role_skills[:8] if s["skill"] in all_nodes_map]
        if not focus_ids:
            focus_ids = [n["id"] for n in graph_data.get("nodes", [])[:8]]

    focus_set = set(focus_ids)
    max_demand = max((all_nodes_map[sid]["demand"] for sid in focus_ids), default=1) or 1

    # Arrange in clean orbital layout within a 550x400 SVG canvas (center skill at (275, 200))
    positioned_nodes = []
    center_x, center_y = 275, 200
    outer_skills = focus_ids[1:]
    count_outer = len(outer_skills)

    if focus_ids:
        hub_id = focus_ids[0]
        hub_meta = all_nodes_map[hub_id]
        positioned_nodes.append(
            {
                "id": hub_id,
                "label": hub_id,
                "category": hub_meta.get("category", "Core"),
                "demand": hub_meta.get("demand", 100),
                "weight": max(72, min(98, round((hub_meta.get("demand", 100) / max_demand) * 95))),
                "x": center_x,
                "y": center_y,
            }
        )

    for idx, skill_id in enumerate(outer_skills):
        angle = (2 * math.pi * idx / max(count_outer, 1)) - math.pi / 2
        rx = 185 if idx % 2 == 0 else 150
        ry = 140 if idx % 2 == 0 else 115
        x = round(center_x + rx * math.cos(angle))
        y = round(center_y + ry * math.sin(angle))
        meta = all_nodes_map[skill_id]
        positioned_nodes.append(
            {
                "id": skill_id,
                "label": skill_id,
                "category": meta.get("category", "Skill"),
                "demand": meta.get("demand", 50),
                "weight": max(65, min(95, round((meta.get("demand", 50) / max_demand) * 90))),
                "x": x,
                "y": y,
            }
        )

    raw_links = [
        link
        for link in graph_data.get("links", [])
        if link["source"] in focus_set and link["target"] in focus_set
    ]
    max_link_weight = max((l["weight"] for l in raw_links), default=1) or 1

    edges = [
        {
            "from": l["source"],
            "to": l["target"],
            "co_occurrence": l["weight"],
            "strength": max(15, min(99, round((l["weight"] / max_link_weight) * 100))),
        }
        for l in sorted(raw_links, key=lambda x: x["weight"], reverse=True)[:18]
    ]

    return {
        "role": canonical_role,
        "metadata": graph_data.get("metadata", {}),
        "nodes": positioned_nodes,
        "edges": edges,
    }


@app.post("/api/skill-gap")
def api_skill_gap(payload: SkillGapRequest) -> Dict[str, Any]:
    canonical_role = resolve_role_name(payload.target_role)
    return get_skill_gap(payload.user_skills, canonical_role)


@app.get("/api/projects")
def api_get_projects(
    role: Optional[str] = Query(default="Data Scientist"),
    missing_skills: Optional[str] = Query(default=None),
) -> Dict[str, Any]:
    canonical_role = resolve_role_name(role)
    role_skill_demand = _load_json(SKILLS_DATA_DIR / "role_skill_demand.json", {})
    saturation_map = _load_json(SKILLS_DATA_DIR / "market_saturation.json", {})
    role_skills = role_skill_demand.get(canonical_role, [])

    parsed_missing = (
        [s.strip() for s in missing_skills.split(",") if s.strip()]
        if missing_skills
        else []
    )
    blueprints = _build_project_blueprints(canonical_role, parsed_missing, role_skills, saturation_map)

    return {
        "role": canonical_role,
        "based_on_missing_skills": parsed_missing,
        "projects": blueprints,
    }


@app.post("/api/resume/analyze")
async def api_analyze_resume(
    file: Optional[UploadFile] = File(default=None),
    target_role: str = Form(default="Data Scientist"),
    text: Optional[str] = Form(default=None),
    file_name: Optional[str] = Form(default=None),
) -> Dict[str, Any]:
    canonical_role = resolve_role_name(target_role)

    if file is not None:
        raw_bytes = await file.read()
        if not raw_bytes:
            raise HTTPException(status_code=400, detail="Uploaded file is empty.")
        extracted_text = _extract_text_from_upload(file.filename or "resume.pdf", raw_bytes)
        if not extracted_text:
            raise HTTPException(
                status_code=400,
                detail="No readable text was found in the uploaded resume. Please try another PDF/DOCX or paste resume text.",
            )
        size_kb = max(1, round(len(raw_bytes) / 1024))
        return _compute_resume_analysis(
            extracted_text,
            canonical_role,
            file.filename or "Uploaded_Resume.pdf",
            f"{size_kb} KB",
        )

    if text and text.strip():
        size_kb = max(1, round(len(text.encode("utf-8")) / 1024))
        return _compute_resume_analysis(
            text.strip(),
            canonical_role,
            file_name or "Sample_Student_Resume.txt",
            f"{size_kb} KB",
        )

    raise HTTPException(status_code=400, detail="Please upload a resume file or provide resume text.")


@app.post("/api/resume/analyze-text")
def api_analyze_resume_text(payload: ResumeTextRequest) -> Dict[str, Any]:
    canonical_role = resolve_role_name(payload.target_role)
    size_kb = max(1, round(len(payload.text.encode("utf-8")) / 1024))
    return _compute_resume_analysis(
        payload.text,
        canonical_role,
        payload.file_name or "Sample_Student_Resume.txt",
        f"{size_kb} KB",
    )


@app.post("/api/chat")
def api_chat(payload: ChatRequest) -> Dict[str, Any]:
    """
    AI Career Assistant endpoint backed directly by Bhumi's empirical job market data,
    NLP skill extractor, skill graph co-occurrences, saturation engine, and skill gap analyzer.
    """
    user_msg = payload.message.strip()
    lower = user_msg.lower()
    active_role = resolve_role_name(payload.target_role) if payload.target_role else None

    canonical_roles = _load_json(DATA_DIR / "canonical_roles.json", [])
    role_skill_demand = _load_json(SKILLS_DATA_DIR / "role_skill_demand.json", {})
    overall_demand = _load_json(SKILLS_DATA_DIR / "overall_skill_demand.json", [])
    saturation_map = _load_json(SKILLS_DATA_DIR / "market_saturation.json", {})

    # Detect if user mentioned any canonical role in the message
    mentioned_role = None
    for r in canonical_roles:
        if r["role"].lower() in lower:
            mentioned_role = r["role"]
            break
    if not mentioned_role:
        for alias_key, target in [
            ("fullstack", "Full Stack Developer"),
            ("full stack", "Full Stack Developer"),
            ("frontend", "Frontend Developer"),
            ("backend", "Backend Developer"),
            ("devops", "DevOps / Cloud Engineer"),
            ("cloud", "DevOps / Cloud Engineer"),
            ("ml engineer", "Machine Learning Engineer"),
            ("ai", "Data Scientist"),
            ("cyber", "Cybersecurity Analyst"),
            ("mobile", "Mobile App Developer"),
            ("qa", "QA / Test Engineer"),
        ]:
            if alias_key in lower:
                mentioned_role = target
                break

    mentioned_skills = extract_skills(user_msg)
    target_role_for_reply = mentioned_role or active_role or "Data Scientist"

    # 1. Saturation query
    if any(kw in lower for kw in ("saturat", "competition", "crowded", "oversaturat")) and mentioned_skills:
        sk = mentioned_skills[0]
        sat = get_saturation_level(sk)
        return {
            "reply": (
                f"**{sat['skill']} Market Saturation: {sat['level']} ({sat['saturation_score']}/100)**\n"
                f"{sat['explanation']} {sat['recommendation']}"
            ),
            "source": "market_saturation_engine",
        }

    # 2. Companion / Skill Graph query
    if any(kw in lower for kw in ("companion", "pair", "together", "with", "graph", "co-occur")) and mentioned_skills:
        sk = mentioned_skills[0]
        companions = get_companion_skills(sk, top_n=5)
        if companions:
            top_str = ", ".join(f"{c['skill']} ({c['co_occurrence']} co-occurrences)" for c in companions)
            return {
                "reply": (
                    f"Based on our Indian tech job graph, skills most frequently paired with **{sk}** are: "
                    f"{top_str}. Combining {sk} with {companions[0]['skill']} boosts profile match significantly."
                ),
                "source": "skill_graph_engine",
            }

    # 3. Skill gap query when user mentions skills they already have
    if any(kw in lower for kw in ("gap", "missing", "ready", "i know", "have ")) and mentioned_skills:
        gap = get_skill_gap(mentioned_skills, target_role_for_reply)
        missing_top = [m["skill"] for m in gap.get("missing_skills", [])[:4]]
        return {
            "reply": (
                f"For **{target_role_for_reply}**, with {', '.join(mentioned_skills)}, your benchmark match is "
                f"**{gap.get('match_percentage', 0)}%** ({gap.get('readiness_verdict', '')}). "
                + (
                    f"Top missing skills to prioritize next: {', '.join(missing_top)}."
                    if missing_top
                    else "You cover the top core skills for this role!"
                )
            ),
            "source": "skill_gap_engine",
        }

    # 4. Role skills / demand query
    if mentioned_role or any(kw in lower for kw in ("skill", "need for", "require", "role", "roadmap", "learn")):
        skills_for_role = role_skill_demand.get(target_role_for_reply, [])[:6]
        if skills_for_role:
            formatted = ", ".join(
                f"{s['skill']} ({s['role_demand_pct']}%)" for s in skills_for_role
            )
            low_sat = [
                s["skill"]
                for s in skills_for_role
                if saturation_map.get(s["skill"], {}).get("level") == "Low"
            ]
            tip = (
                f" High-leverage differentiators with lower competition: {', '.join(low_sat[:3])}."
                if low_sat
                else ""
            )
            return {
                "reply": (
                    f"For **{target_role_for_reply}** in our analyzed Indian job dataset, top employer-demanded skills are: "
                    f"{formatted}.{tip}"
                ),
                "source": "role_skill_demand",
            }

    # 5. Project ideas query
    if any(kw in lower for kw in ("project", "portfolio", "build", "capstone")):
        role_skills = role_skill_demand.get(target_role_for_reply, [])
        bps = _build_project_blueprints(target_role_for_reply, [], role_skills, saturation_map)
        if bps:
            bp = bps[0]
            return {
                "reply": (
                    f"Recommended **{target_role_for_reply}** project: **{bp['title']}** "
                    f"(Stack: {', '.join(bp['tags'])} | Timeline: {bp['timeline']}). "
                    f"Check the Gap-to-Project tab for full deliverables!"
                ),
                "source": "project_generator",
            }

    # 6. Resume / Hackathon / Prep guidance
    if any(kw in lower for kw in ("resume", "cv", "ats")):
        return {
            "reply": (
                "Upload your PDF or DOCX resume in the **Resume Analyzer** tab! "
                "Our NLP extractor benchmarks your skills against 80+ canonical technologies and ranks your exact gaps for your target role."
            ),
            "source": "career_guidance",
        }

    if any(kw in lower for kw in ("hackathon", "competition", "contest")):
        top_tech = ", ".join(s["skill"] for s in overall_demand[:5])
        return {
            "reply": (
                f"For hackathons, build a working MVP around a real problem using high-demand stacks like {top_tech}. "
                "Pair a clean React UI with a FastAPI + NLP backend and clear live metrics."
            ),
            "source": "career_guidance",
        }

    if mentioned_skills:
        sk = mentioned_skills[0]
        sat = get_saturation_level(sk)
        companions = [c["skill"] for c in get_companion_skills(sk, top_n=3)]
        return {
            "reply": (
                f"**{sk}** has **{sat['level']}** market saturation ({sat['saturation_score']}/100). "
                + (f"It pairs most frequently with {', '.join(companions)}. " if companions else "")
                + sat["recommendation"]
            ),
            "source": "skill_intelligence",
        }

    # Default smart market overview
    top_roles = ", ".join(r["role"] for r in canonical_roles[:4])
    top_skills = ", ".join(s["skill"] for s in overall_demand[:5])
    return {
        "reply": (
            f"I can analyze **16 career roles** (like {top_roles}) and **80+ skills** from Bhumi's cleaned Indian job dataset. "
            f"Top market skills overall include {top_skills}. Try asking: 'What skills do I need for a Data Analyst?' "
            "or 'Is Docker saturated?' or 'What pairs well with Python?'"
        ),
        "source": "overview",
    }
