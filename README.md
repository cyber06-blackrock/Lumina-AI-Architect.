# Lumina AI: High-Fidelity Project Architect

Lumina is a next-generation AI project architect designed to transform abstract ideas into production-ready technical roadmaps. It combines multi-source intelligence (Wikipedia + simulated Google Datasets) with a relational persistence layer to provide actionable, data-backed insights for developers and founders.

## 🚀 Key Features
- **Multi-Track Roadmap Engine**: Generates three distinct implementation paths for every project (MVP, Scalable, and Social/Impact).
- **Predictive Outcome Modeling**: Provides "Optimistic," "Average," and "Conservative" success trajectories based on industry growth data.
- **BigQuery-Scale Intelligence**: Simulates deep-dive market research using Google Public Datasets (CAGR, Google Trends, Historical Success Rates).
- **Relational History Persistence**: Stores every architectural session in a SQLite database with full state restoration.
- **ChatGPT-Inspired UI**: A high-fidelity, dark-mode conversational interface built with React and Framer Motion.

## 🏗️ Architecture & Structure

### Technical Stack
- **Frontend**: React (Vite), Framer Motion (Animations), Lucide React (Icons), Axios (API calls).
- **Backend**: Python (Flask), Flask-SQLAlchemy (ORM), Flask-CORS.
- **Database**: SQLite (Relational storage for tasks, roadmaps, and market analysis).
- **Intelligence**: Custom engine simulating Wikipedia knowledge retrieval and BigQuery dataset analysis.

### Repository Structure
```text
/
├── backend/
│   ├── app.py           # Flask entry point & environment setup
│   ├── routes.py        # Core Architect Engine & API endpoints
│   ├── models.py        # SQLite Database models (Task, History)
│   └── instance/        # SQLite Database location
└── frontend/
    ├── src/
    │   ├── pages/       # Home.jsx (Main UI), Home.css (Styles)
    │   └── assets/      # Global assets
    ├── index.html       # Entry HTML
    └── package.json     # Frontend dependencies
```

## 🧠 Technical Decisions & AI Usage

### 1. Phased Architecture over Flat Lists
We decided to present information in **Phased Roadmaps** rather than simple lists. This ensures the user understands the sequential dependencies of building a project, from "Foundation" to "Performance Scaling."

### 2. Multi-Track Strategy
To cater to different business goals, Lumina generates three tracks (MVP, Scale, Social). This decision was made to provide "Branching Logic" in project planning, allowing users to choose their own risk/reward profile.

### 3. State-Restoration via JSON Persistence
The database stores the `ai_full_plan` as a JSON object. This allows the frontend to perform a **"Full Context Restore"** when a user clicks a history item, recreating the exact UI state (including scenarios and tracks) of the previous session.

### 4. AI-Driven Guidance
The project was built using an "Agentic Pair Programming" approach. Specific rules were established for the AI agents:
- **Aesthetic First**: Prioritize glassmorphism and modern dark-mode UI.
- **Relational Integrity**: Every AI prediction must be logged in the relational DB.
- **Context Awareness**: Use past project data to refine future roadmap suggestions.

## 🛡️ Risks & Extension Approach
- **Data Accuracy**: Current market data is simulated. The next extension is to integrate live APIs (Google Trends API, Alpha Vantage) for real-time accuracy.
- **Auth Expansion**: The UI is ready for Multi-User Workspaces; the next step is integrating Firebase or JWT-based authentication.
- **Scalability**: For larger datasets, moving from SQLite to PostgreSQL is recommended as the project history grows.

---

### 🎥 Walkthrough Guide
1. **Initialize**: Run `python app.py` and `npm run dev`.
2. **Brainstorm**: Type an idea (e.g., "AI Health Tracker").
3. **Analyze**: Observe the animated processing bar and the multi-track roadmap generation.
4. **Outcome**: Review the "Predicted Outcomes" section for risk assessment.
5. **History**: Use the sidebar to time-travel between different architectural sessions.
