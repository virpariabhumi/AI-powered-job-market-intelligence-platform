/**
 * chatService.js
 *
 * PURPOSE:
 *   This file is the single place where AI responses are generated.
 *   Currently it returns MOCK responses for frontend-only testing.
 *
 * BACKEND INTEGRATION (when ready):
 *   Replace the entire body of `getAIResponse` with a real API call:
 *
 *   export async function getAIResponse(userMessage) {
 *     const response = await fetch('/api/chat', {
 *       method: 'POST',
 *       headers: { 'Content-Type': 'application/json' },
 *       body: JSON.stringify({ message: userMessage }),
 *     });
 *     if (!response.ok) throw new Error('API error');
 *     const data = await response.json();
 *     return data.reply;
 *   }
 *
 *   Expected request body:  { "message": "user's question" }
 *   Expected response body: { "reply": "AI's answer" }
 */

// ---------------------------------------------------------------------------
// Keyword-based mock responses (frontend-only, no API calls)
// ---------------------------------------------------------------------------

const MOCK_RESPONSES = [
  {
    keywords: ['data analyst', 'data analysis'],
    reply:
      'For a **Data Analyst** role, key skills include SQL, Python (Pandas, NumPy), Excel, data visualization (Power BI, Tableau), statistics, and basic machine learning concepts. Focus on storytelling with data — that is what separates good analysts from great ones.',
  },
  {
    keywords: ['data scientist', 'data science', 'ml engineer'],
    reply:
      'A **Data Scientist** needs Python, machine learning (Scikit-learn, TensorFlow/PyTorch), SQL, statistics, and feature engineering. Strong communication skills to present insights to non-technical stakeholders are equally important.',
  },
  {
    keywords: ['frontend', 'front-end', 'web developer', 'react'],
    reply:
      'For **Frontend Development**, master HTML, CSS, JavaScript, then React or Vue. Learn Tailwind CSS, Git, REST APIs, and accessibility basics. Build 2–3 portfolio projects that show real-world problem solving — not just tutorial clones.',
  },
  {
    keywords: ['backend', 'back-end', 'node', 'django', 'fastapi'],
    reply:
      'For **Backend Development**, focus on a language (Node.js, Python with FastAPI/Django, or Java with Spring Boot), databases (SQL + MongoDB), REST API design, authentication (JWT), and deployment basics (Docker, cloud).',
  },
  {
    keywords: ['full stack', 'fullstack'],
    reply:
      'A **Full Stack Developer** combines frontend (React, HTML/CSS) and backend (Node.js or Python) skills. Learn REST APIs, databases, Git, and cloud deployment. The MERN or PERN stack is popular for beginners.',
  },
  {
    keywords: ['devops', 'cloud', 'aws', 'azure'],
    reply:
      'For a **DevOps / Cloud** role, learn Linux, Docker, Kubernetes, CI/CD pipelines (GitHub Actions), and at least one cloud provider (AWS, Azure, or GCP). Infrastructure-as-Code tools like Terraform are a bonus.',
  },
  {
    keywords: ['cybersecurity', 'security', 'ethical hacking'],
    reply:
      'For **Cybersecurity**, start with networking fundamentals, Linux, Python scripting, and then specialize in ethical hacking, OWASP Top 10, or SOC analysis. Certifications like CompTIA Security+ or CEH add credibility.',
  },
  {
    keywords: ['resume', 'cv', 'portfolio'],
    reply:
      'A strong tech resume includes: 1) a skills section with tools and technologies, 2) 2–3 impactful projects with quantified outcomes, 3) relevant internships or coursework, and 4) GitHub + LinkedIn links. Keep it to one page.',
  },
  {
    keywords: ['project', 'project idea', 'portfolio project', 'build'],
    reply:
      'Great portfolio project ideas: a real-time dashboard pulling live data, a full-stack CRUD app with authentication, a machine learning model predicting something domain-specific, or an open-source contribution. Check the Gap-to-Project tab for personalized blueprints!',
  },
  {
    keywords: ['skill gap', 'missing skill', 'what to learn', 'gap'],
    reply:
      'To find your skill gap: compare the skills listed in 5–10 job postings for your target role against your current profile. Focus on the skills that appear in most postings but are absent from your resume. The Resume Analyzer tab does this automatically!',
  },
  {
    keywords: ['learning path', 'roadmap', 'how to start', 'beginner'],
    reply:
      'A typical learning path: 1) Pick a domain (web, data, cloud), 2) Learn one core language deeply, 3) Build small projects, 4) Contribute to open source or internships, 5) Iterate based on job posting feedback. Consistency beats intensity.',
  },
  {
    keywords: ['hackathon', 'competition', 'contest'],
    reply:
      'To prepare for hackathons: practice building MVPs quickly, learn to use APIs effectively, have a boilerplate project ready, and focus on a clear problem statement. Devfolio, MLH, and Smart India Hackathon are great places to find competitions.',
  },
  {
    keywords: ['internship', 'job', 'placement', 'interview'],
    reply:
      'For internship/job prep: 1) Solve 50+ LeetCode easy/medium problems, 2) Know your projects deeply, 3) Practice explaining your work in simple terms, 4) Research the company before interviews, 5) Have 3 strong questions ready to ask the interviewer.',
  },
  {
    keywords: ['technology', 'tech stack', 'what technology', 'tool'],
    reply:
      'The most in-demand technologies in 2025: Python, React, Node.js, TypeScript, SQL, Docker, AWS, and Git. For AI/ML specifically: PyTorch, Hugging Face, and LangChain. Pick based on your target role — not just trending lists.',
  },
  {
    keywords: ['ai', 'machine learning', 'deep learning', 'llm', 'gen ai'],
    reply:
      'For AI/ML roles: learn Python first, then NumPy, Pandas, Scikit-learn, and PyTorch or TensorFlow. For Generative AI specifically, explore Hugging Face, LangChain, and prompt engineering. Mathematics (linear algebra, probability) is the long-term differentiator.',
  },
  {
    keywords: ['salary', 'pay', 'income', 'package'],
    reply:
      'Salary ranges vary by role and location. In India, freshers in software roles typically earn ₹4–12 LPA, with data and AI roles at ₹6–18 LPA for 0–2 years experience. Globally, tech salaries are significantly higher. Build skills and negotiate confidently.',
  },
];

const FALLBACK_REPLY =
  "That's a great question! I'm still learning to answer that specific query. For now, try asking me about: career roles, required skills, skill gaps, learning paths, project ideas, hackathons, resume tips, or technologies to learn. I'm here to help!";

/**
 * getAIResponse
 *
 * Takes the user's message and returns a mock AI reply string.
 * This simulates a realistic delay so the typing indicator is visible.
 *
 * @param {string} userMessage - The message typed by the user
 * @returns {Promise<string>} - A promise that resolves to the AI reply
 */
export async function getAIResponse(userMessage) {
  // Simulate realistic network/processing delay (800–1400ms)
  const delay = 800 + Math.random() * 600;
  await new Promise((resolve) => setTimeout(resolve, delay));

  const lowerMessage = userMessage.toLowerCase();

  // Find the first matching response by checking if any keyword appears in the message
  const matched = MOCK_RESPONSES.find((item) =>
    item.keywords.some((keyword) => lowerMessage.includes(keyword))
  );

  return matched ? matched.reply : FALLBACK_REPLY;
}
