# SkillOrbit — Frontend (React + Vite)

Frontend application for the **AI-Powered Job Market Intelligence Platform**, built with React 19, Vite, Tailwind CSS, and Lucide icons.

## Project Structure

- `src/App.jsx` — Main application shell, authentication flow, tab routing, and theme provider
- `src/context/ThemeContext.jsx` — Light/dark theme state and `localStorage` persistence
- `src/components/AuthScreen.jsx` — Login/registration screen with role selection
- `src/components/Navbar.jsx` — Navigation bar, role context, theme toggle, and help trigger
- `src/components/Overview.jsx` — Dashboard overview with target role selector and key metrics
- `src/components/MarketSaturation.jsx` — Skill demand vs. competition saturation explorer
- `src/components/SkillGraph.jsx` — Interactive SVG demand-weighted skill co-occurrence graph
- `src/components/GapToProject.jsx` — Tailored portfolio project blueprints for skill gaps
- `src/components/ResumeAnalyzer.jsx` — Resume upload/benchmarking UI and skill gap summary
- `src/components/Chatbot/Chatbot.jsx` — Floating AI Career Assistant widget
- `src/components/Chatbot/chatService.js` — Isolated chat response service (ready for `POST /api/chat`)
- `src/components/HelpDrawer.jsx` / `HelpModal.jsx` — Contextual help and FAQ drawer
- `src/components/ThemeToggle.jsx` — Light/dark mode toggle button
- `src/data/mockData.js` — Frontend mock datasets used prior to backend integration

## Running Locally

```bash
npm install
npm run dev
```

## Build & Lint

```bash
npm run build
npm run lint
```
