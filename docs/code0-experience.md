# Code0 – AI-Assisted Development Experience

## Activity 1: Application Architecture Review

**Development stage:** Initial project setup

**Objective:**
Evaluate the initial MERN project structure and identify architectural improvements before implementing application features.

**How Code0 was used:**
Code0 was used to analyse the existing repository structure, installed dependencies, frontend configuration and backend organisation.

**Key findings:**
- The frontend contained the default Vite starter application.
- Backend entry files and directories were not yet implemented.
- A dedicated service layer was missing.
- Tailwind CSS, Redux and routing were installed but not configured.
- Environment variable documentation was incomplete.
- Centralised validation and error handling were required.

**Engineering decisions:**
- Adopt a dedicated backend service layer.
- Follow a feature-based frontend architecture.
- Separate Express application configuration from server startup.
- Use RTK Query instead of introducing a separate HTTP client.
- Prioritise core application functionality before expanding interview scheduling.

**Independent verification:**
The project structure and dependency findings were reviewed against the VS Code workspace. Further verification will be performed during implementation and testing.

**Outcome:**
Established a clearer implementation plan and identified architectural improvements before feature development.

**Implementation status:** Recommendations reviewed; implementation pending.