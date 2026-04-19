# AI Agent Guidance & Constraints (Lumina)

This document outlines the specific rules, coding standards, and behavioral constraints used to guide AI agents during the development of Lumina.

## 🎯 Primary Directives
1. **Aesthetic Excellence**: All UI components must prioritize modern aesthetics (Dark Mode, Glassmorphism, Fluid Animations). No "MVP-looking" components allowed.
2. **Data-Backed Persistence**: No AI output is "ephemeral." Every prediction and roadmap must be committed to the relational SQLite database for historical retrieval.
3. **Architectural Clarity**: Code must follow a clear separation of concerns (Flask Routes for Logic, React Components for Presentation).

## 🛠️ Coding Standards
- **Component Isolation**: React components (like `Home.jsx`) should handle their own local state and animations using Framer Motion.
- **Relational Integrity**: Use Flask-SQLAlchemy for all database interactions to ensure schema consistency.
- **Async Reliability**: Use `setTimeout` and `messagesEndRef` to ensure "Auto-Scroll" works even when dynamic content is loading.

## 🧱 UI/UX Constraints
- **Typography**: Strictly use the "Outfit" font (Google Fonts) for a premium tech feel.
- **Palette**: Use `#8b5cf6` (Violet) and `#ec4899` (Pink) for gradients. Backgrounds should be charcoal/black (`#030303` or `#212121`).
- **Interactive Feedback**: Every user action (Sending a message, Clicking history) must have a visual transition or loading state.

## 🧠 Intelligence Rules (Architect Engine)
- **Multi-Source Logic**: The AI must simulate research from at least two sources (Wikipedia and BigQuery) before providing a final roadmap.
- **Scenario Analysis**: Every roadmap must provide three success trajectories (Optimistic, Average, Conservative) to simulate risk assessment.
- **Phased Output**: Roadmaps must be divided into logical "Phases" (Foundation, Performance, etc.) rather than a flat list.

## 🚀 Agent Workflow
1. **Plan**: Analyze the user request against the existing database schema.
2. **Build**: Implement changes using `replace_file_content` to maintain file integrity.
3. **Verify**: Ensure the "Engine Status" remains online and the UI reflects the new state.
