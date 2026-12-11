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

## Activity 2: Backend Foundation Review and Security Improvements

**Development stage:** Backend foundation and initial testing

**Objective:**

Review the Express server configuration, database connection handling, environment validation, security middleware, error handling and automated test coverage.

**How Code0 was used:**

Code0 analysed the backend foundation files and provided severity-classified findings with recommendations for improving application security, reliability and maintainability.

**Key recommendations received:**

- Improve database connection failure handling.
- Strengthen environment variable validation.
- Review CORS preflight handling.
- Expand automated test coverage.
- Introduce database health monitoring.
- Configure authentication-specific rate limiting.

**Independent verification:**

The initial application was successfully connected to MongoDB Atlas, and all three existing automated tests passed.

I reviewed Code0's recommendations against the actual implementation and identified the following:

- Database connection failures were already propagated to the server startup catch block.
- Application-level CORS middleware already provides preflight handling.
- The suggested wildcard OPTIONS route was not appropriate for Express 5 as written.
- The suggested poolSize option was outdated for modern Mongoose.
- Authentication-specific error handling was deferred until authentication implementation.

I also identified an express-rate-limit deprecation warning through local execution.

**Implementation decisions:**

- Improve environment variable validation.
- Add database cleanup during startup failures.
- Replace the deprecated rate limiter default import with the named import.
- Add a database readiness endpoint.
- Expand automated tests to verify CORS, security headers and database availability.
- Retain default connection pooling and avoid unnecessary retry complexity.

**Final outcome:**

- Initial automated tests: 3/3 passed.
- Updated automated tests: [Insert actual result].
- Database readiness endpoint: [Insert actual response].
- Deprecation warning: [Confirm whether resolved].

**Learning:**

AI-assisted code reviews can identify useful improvements, but their severity classifications and implementation suggestions must be independently validated against the actual source code, framework behaviour and test results.
