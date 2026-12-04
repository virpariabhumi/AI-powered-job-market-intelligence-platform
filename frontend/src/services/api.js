/**
 * Centralized API client for communicating with the FastAPI backend (`backend/main.py`),
 * which wraps the Data + NLP intelligence layer (`src/`).
 *
 * In Vite development (`npm run dev`), `/api/*` is proxied automatically to `http://127.0.0.1:8000`.
 * For production deployments, set `VITE_API_BASE_URL` if the API is hosted separately.
 */

const API_BASE = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '');

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, options);
  if (!response.ok) {
    let errorMessage = `Request failed (${response.status})`;
    try {
      const data = await response.json();
      if (data?.detail) {
        errorMessage = typeof data.detail === 'string' ? data.detail : JSON.stringify(data.detail);
      }
    } catch {
      // Ignore JSON parse error for non-JSON responses
    }
    throw new Error(errorMessage);
  }
  return response.json();
}

export function fetchHealth() {
  return request('/api/health');
}

export function fetchRoles() {
  return request('/api/roles');
}

export function fetchOverview(role) {
  const params = new URLSearchParams({ role: role || 'Data Scientist' });
  return request(`/api/overview?${params.toString()}`);
}

export function fetchSaturation(role, scope = 'role') {
  const params = new URLSearchParams({
    role: role || 'Data Scientist',
    scope,
  });
  return request(`/api/saturation?${params.toString()}`);
}

export function fetchSkillGraph(role, centerSkill = '') {
  const params = new URLSearchParams({ role: role || 'Data Scientist' });
  if (centerSkill) {
    params.set('center_skill', centerSkill);
  }
  return request(`/api/skill-graph?${params.toString()}`);
}

export function fetchSkillCompanions(skill, topN = 5) {
  const params = new URLSearchParams({
    skill,
    top_n: String(topN),
  });
  return request(`/api/skills/companions?${params.toString()}`);
}

export function fetchProjects(role, missingSkills = []) {
  const params = new URLSearchParams({ role: role || 'Data Scientist' });
  if (missingSkills && missingSkills.length > 0) {
    params.set('missing_skills', missingSkills.join(','));
  }
  return request(`/api/projects?${params.toString()}`);
}

export function analyzeResumeFile(file, targetRole) {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('target_role', targetRole || 'Data Scientist');

  return request('/api/resume/analyze', {
    method: 'POST',
    body: formData,
  });
}

export function analyzeResumeText(text, targetRole, fileName = 'Sample_Student_Resume.txt') {
  return request('/api/resume/analyze-text', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      text,
      target_role: targetRole || 'Data Scientist',
      file_name: fileName,
    }),
  });
}

export function sendChatMessage(message, targetRole) {
  return request('/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      message,
      target_role: targetRole || undefined,
    }),
  });
}
