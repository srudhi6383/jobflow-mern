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
The project structure and dependency findings were reviewed against the VS Code workspace. Accepted architectural recommendations were implemented and subsequently verified through source-code inspection, automated integration tests, and frontend production builds.

**Outcome:**
Established a clearer implementation plan and identified architectural improvements before feature development.

**Implementation status:** Accepted architectural recommendations implemented and verified through automated integration tests, production builds, and manual testing.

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
- Updated automated tests: 6/6 passed.
- Database readiness endpoint: HTTP 200 OK when the database is connected and HTTP 503 Service Unavailable when the database is unavailable.
- Deprecation warning: Resolved by replacing the default express-rate-limit import with the named rateLimit import.

**Learning:**

AI-assisted code reviews can identify useful improvements, but their severity classifications and implementation suggestions must be independently validated against the actual source code, framework behaviour and test results.

## Activity 3: Runtime Debugging and Independent AI Validation

**Development stage:** Backend debugging

**Objective:**

Investigate why the Express server terminated immediately after successfully connecting to MongoDB and starting on port 5000.

**Observed behaviour:**

- MongoDB connection was successful.
- Express reported successful server startup.
- Nodemon immediately reported an application crash.
- Thunder Client returned a connection refused error.

**How Code0 was used:**

Code0 was asked to trace the execution flow in server.js, identify the root cause and recommend a minimal fix.

**Code0's findings:**

- Suggested a potential race condition in HTTP server error listener registration.
- Identified possible unhandled promise rejections.
- Recommended changing the server event listener configuration.
- Suggested adding a graceful shutdown timeout.

**Independent verification:**

After reviewing the original source code with additional debugging assistance, I identified that the proposed race condition was not supported by the observed execution flow.

The actual root cause was an unconditional mongoose.disconnect() call followed by process.exit(1), positioned outside the startup error catch block.

These statements executed even after successful server startup, terminating the application.

I also identified that Code0's proposed solution still called app.listen() before registering the error listener, contradicting its own explanation.

**Implementation:**

- Moved database cleanup into the startup error catch block.
- Removed unconditional process termination from the successful startup path.
- Retained the existing HTTP server error listener.
- Avoided unnecessary architectural changes.

**Final outcome:**

- Server stability: Resolved. The server continued running successfully after connecting to MongoDB and starting on port 5000.
- Application health endpoint: HTTP 200 OK.
- Database health endpoint: HTTP 200 OK with a successful database health response.
- Regression tests: 6/6 backend foundation tests passed.

**Learning:**

AI-assisted debugging can provide useful investigation paths, but suggested root causes must be verified against actual execution flow, source code and runtime evidence. An AI recommendation should not be implemented solely because it is classified as critical.

## Activity 4: Authentication and Security Review

**Development stage:** User authentication implementation

**Objective:**

Review the registration, login, logout and protected-route workflows for security vulnerabilities, validation issues and maintainability.

**How Code0 was used:**

Code0 analysed the authentication module, including the User model, service layer, controllers, routes, validation middleware, JWT utilities, CSRF protection and application configuration.

**Key findings:**

- Potential email enumeration through login response timing.
- Inconsistent duplicate-email messages during concurrent registration.
- Valid JWT tokens belonging to deleted user accounts.
- Recommendations regarding CSRF protection, logout authentication and refresh tokens.
- Suggested automated authentication integration tests.

**Independent evaluation:**

The existing custom-header requirement, restricted CORS configuration and Origin validation provide browser-based CSRF protection. Allowing requests without an Origin header is intentional for non-browser API clients.

Logout does not require authentication because users should be able to clear expired or invalid authentication cookies.

The seven-day JWT expiry without refresh tokens is an intentional project-scope decision.

**Accepted improvements:**

- Introduced a dummy bcrypt hash comparison for nonexistent users to reduce login timing differences.
- Standardised duplicate-email error responses.
- Added account-existence verification to protected routes.
- Added User model initialization during server startup.
- Introduced isolated MongoDB integration testing.

**Verification results:**

- Registration and login: Successful.
- Existing health regression tests: 6/6 passed.
- Protected route after logout: HTTP 401 Unauthorized when accessed without a valid authentication cookie.
- Updated authentication integration tests: 15/15 passed.
- Total automated tests: 21/21 passed.

**Learning:**

Security recommendations require contextual evaluation. Not every reported issue is a vulnerability, and improvements should be selected according to the application's architecture, threat model and requirements.

## Activity 5 — Final Full-Stack Submission-Readiness Review

### Objective

Perform a comprehensive review of the completed JobFlow application before submission, focusing on security, backend architecture, frontend performance, business logic, testing, and repository readiness.

### Prompt Provided to Code0

Review the complete JobFlow MERN application for submission readiness. Inspect the actual source files and identify security vulnerabilities, architectural issues, business-logic inconsistencies, frontend performance problems, missing regression tests, and documentation gaps.

Classify findings by severity, provide relevant file references, distinguish confirmed bugs from potential risks, and prioritize essential fixes. Do not automatically modify any files.

### Code0 Findings

Code0 reported the following:

- No critical runtime security vulnerabilities identified within the reviewed source code.
- Inconsistent timezone handling for application dates.
- Inconsistent upcoming interview visibility between the Dashboard and Interviews pages.
- Unnecessary full-screen loading during authenticated route checks.
- Missing regression tests for interview and follow-up filtering.
- Potential scalability limitations in pagination and sequential application fetching.
- Stateless JWT sessions cannot revoke previously copied tokens on logout.
- Production deployment requires appropriate cookie, CORS, environment, and proxy configuration.
- Uncommitted implementation files and missing root README documentation.
- Unused template assets requiring cleanup.

### Independent Evaluation and Decisions

I evaluated the recommendations against the existing implementation and project requirements instead of accepting every suggestion automatically.

| Recommendation | Decision | Reason |
|---|---|---|
| Fix applied-date timezone handling | Accepted | Calendar dates should remain consistent across browser timezones. |
| Fix interview visibility inconsistency | Accepted | Dashboard and Interviews pages should follow consistent event-filtering rules. |
| Improve PublicRoute loading | Accepted | Avoid unnecessary loading screens when authenticated user data is cached. |
| Change earlier-today events from Past to Today | Rejected | Events whose scheduled time has elapsed are correctly classified as past events. |
| Implement JWT token revocation | Deferred | A valid future security enhancement, but outside the current assessment scope. |
| Replace offset pagination | Deferred | Existing pagination is sufficient for the current application scale. |
| Replace sequential application fetching | Deferred | A dedicated scheduled-events endpoint would be a better long-term solution. |
| Remove unused template assets | Accepted | Improves repository cleanliness. |
| Document deployment limitations | Accepted | Prevents incorrect assumptions about cross-site cookie authentication. |

### Implementation Changes

The following improvements were implemented after evaluating the review:

1. Introduced a dedicated UTC date formatter for application calendar dates while preserving local timezone formatting for scheduled events and timestamps.
2. Updated the dashboard query to include upcoming interviews regardless of application stage, excluding rejected and withdrawn applications.
3. Preserved the distinction between application-stage statistics and scheduled interview events.
4. Improved authenticated public-route loading behaviour.
5. Added three dashboard regression tests.
6. Simplified the Settings page by removing unnecessary technical information.
7. Reused the existing shared Modal component for logout confirmation.

### Independent Verification

The initial regression test execution revealed undefined test variables. I inspected the existing test setup and corrected the tests to reuse the authenticated Supertest agent and application-creation helper.

The corrected tests verify:

- Upcoming interviews are included for applications in the Applied stage.
- Rejected and withdrawn applications are excluded from upcoming interviews.
- Rejected and withdrawn applications are excluded from upcoming follow-ups.
- Application-stage counts remain independent of scheduled events.

Final backend test results:

| Test Suite | Passing Tests |
|---|---:|
| Authentication | 15 |
| Application CRUD and Security | 29 |
| Dashboard Statistics | 13 |
| Health and Middleware | 6 |
| Total | 63 |

Frontend verification included production compilation, ESLint, and manual UI testing.

Route-level lazy loading reduced the main JavaScript bundle from 828.42 KB to approximately 383.09 KB, representing a reduction of approximately 53.76% in the main bundle size.

### Evidence

- [Code0 Final Project Review](screenshots/code0-final-project-review.png)
- [Final Backend Test Results](screenshots/backend-final-test-results.png)

### Learning Outcome

This activity demonstrated the importance of independently evaluating AI-generated code-review recommendations. While Code0 successfully identified several useful improvements, some recommendations required additional consideration of application behaviour, project scope, and implementation trade-offs.

The final decisions were based on source-code inspection, regression testing, manual verification, and practical project requirements rather than automatically applying AI-generated suggestions.

---

## Overall Code0 Experience

Code0 was used throughout the development lifecycle as an AI-assisted engineering tool for architecture planning, code review, debugging, security evaluation, and final quality assurance.

The development process involved:

- Providing project-specific prompts.
- Reviewing AI-generated recommendations.
- Identifying incorrect or unnecessary suggestions.
- Implementing relevant improvements.
- Independently verifying changes through automated tests and manual testing.

Code0 accelerated the review process and helped identify potential issues, while implementation decisions and final verification remained under developer control.