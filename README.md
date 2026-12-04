# SkillOrbit — AI-Powered Job Market Intelligence Platform

Full-stack platform combining an NLP & Labor-Market Intelligence engine (`src/`, `data/`) with a FastAPI REST backend (`backend/`) and a React + Vite frontend (`frontend/`).

## Architecture

- **`src/` & `data/`** — Data cleaning, taxonomy normalization (80+ canonical skills), role standardization (16 canonical roles), NetworkX skill co-occurrence graph, market saturation scoring, and skill gap analysis across 12,187 Indian job postings.
- **`backend/main.py`** — FastAPI REST server exposing endpoints (`/api/roles`, `/api/overview`, `/api/saturation`, `/api/skill-graph`, `/api/skills/companions`, `/api/skills/saturation`, `/api/skill-gap`, `/api/extract-skills`, `/api/projects`, `/api/resume/analyze`, `/api/chat`).
- **`frontend/`** — React 19 + Vite + Tailwind CSS UI with light/dark theme, Market Saturation Radar, Demand-Weighted Skill Graph, Gap-to-Project Generator, PDF/DOCX Resume Analyzer, and AI Career Assistant chatbot.

## Running the Integrated Website Locally

### 1. Start the FastAPI Backend

```bash
pip install -r requirements.txt
uvicorn backend.main:app --reload --port 8000
```

### 2. Start the React Frontend

```bash
cd frontend
npm install
npm run dev
```

Vite proxies `/api/*` requests to `http://127.0.0.1:8000` automatically (configured in `frontend/vite.config.js`). Open the local URL shown by Vite (default `http://localhost:5173`).

## Running Verification Tests

```bash
python tests/test_pipeline.py
cd frontend && npm run build && npm run lint
```
