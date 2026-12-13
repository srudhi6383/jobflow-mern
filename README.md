# JobFlow — Job Application Tracker

JobFlow is a full-stack MERN application designed to help job seekers organize job opportunities, track application progress, schedule interviews and follow-ups, and gain insights into their job search through an interactive dashboard.

The application provides a centralized workspace for managing the entire job application journey, from saving an opportunity to receiving an offer.

Developed as part of the Frigga Cloud Software Developer Internship assessment.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-Runtime-339933?logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express-5-000000?logo=express)
![MongoDB](https://img.shields.io/badge/MongoDB-Database-47A248?logo=mongodb&logoColor=white)
![Redux Toolkit](https://img.shields.io/badge/Redux_Toolkit-State_Management-764ABC?logo=redux)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![Tests](https://img.shields.io/badge/Backend_Tests-63_Passing-brightgreen)

---

## Live Demo

JobFlow is deployed and publicly accessible.

| Component | URL |
|---|---|
| Live Application | [Launch JobFlow](https://jobflow-mern-rho.vercel.app) |
| Backend API | [API Health Check](https://jobflow-api-hhmy.onrender.com/api/health) |
| Database Health | [Database Health Check](https://jobflow-api-hhmy.onrender.com/api/health/db) |
| Source Code | [GitHub Repository](https://github.com/srudhi6383/jobflow-mern) |

Users can register a new account and explore all application features directly without installing the project locally.

**Note:** The backend is hosted on Render's free tier. The initial request may experience a short delay if the service is waking up after inactivity.

---

## Table of Contents

- [Features](#features)
- [Screenshots](#screenshots)
- [Technology Stack](#technology-stack)
- [Application Architecture](#application-architecture)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [API Documentation](#api-documentation)
- [Security](#security)
- [Testing](#testing)
- [Performance Optimization](#performance-optimization)
- [AI-Assisted Development with Code0](#ai-assisted-development-with-code0)
- [Design Decisions and Known Limitations](#design-decisions-and-known-limitations)

---

## Features

### Authentication

- User registration and login.
- Secure password hashing using bcrypt.
- JWT-based authentication with HTTP-only cookies.
- Protected application routes.
- Persistent authentication across page refreshes.
- Logout with confirmation.

### Dashboard

- Overview of total and active applications.
- Interview and offer statistics.
- Application status distribution.
- Monthly application activity.
- Upcoming interviews and follow-ups.
- Recently added applications.

### Application Management

- Create, view, update, and delete job applications.
- Track company, position, location, salary, and job URL.
- Manage application statuses:
  - Saved
  - Applied
  - Assessment
  - Interview
  - Offer
  - Rejected
  - Withdrawn
- Assign application priorities.
- Track employment types and work modes.
- Store recruiter contact information and personal notes.
- Search, filter, sort, and paginate applications.
- Delete applications with confirmation.

### Interview and Follow-up Management

- Schedule interviews and follow-ups.
- View upcoming and past events.
- Reschedule existing events.
- Cancel scheduled events.
- Exclude rejected and withdrawn applications from upcoming events.
- Maintain application-stage statistics separately from scheduled events.

### Analytics

- Application pipeline visualization.
- Monthly application trends.
- Work mode distribution.
- Interview, offer, rejection, and active application percentages.
- Rule-based insights derived from application data.

### Settings

- View personal account information.
- View account creation date.
- Secure logout with a reusable confirmation modal.

### User Experience

- Responsive desktop, tablet, and mobile layouts.
- Reusable UI components.
- Loading, error, and empty states.
- Toast notifications.
- Client-side and server-side validation.
- Accessible native dialog-based modals.
- Route-level lazy loading.
- Application-level error boundary.

---

## Screenshots

The screenshots below demonstrate the application using sample job application records.

### Dashboard

![Dashboard](docs/screenshots/dashboard.png)

### Application Management

![Applications](docs/screenshots/applications.png)

### Add Application

![Add Application](docs/screenshots/add-application.png)

### Interview and Follow-up Scheduling

![Interviews](docs/screenshots/interviews.png)

### Analytics

![Analytics](docs/screenshots/analytics.png)

### Mobile Responsiveness

![Mobile Responsiveness](docs/screenshots/mobile-responsiveness.png)

---

## Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React 19, JavaScript, Vite 8 |
| Styling | Tailwind CSS 4 |
| State Management | Redux Toolkit, RTK Query |
| Routing | React Router |
| Data Visualization | Recharts |
| Icons | Lucide React |
| Notifications | React Hot Toast |
| Backend | Node.js, Express.js 5 |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcryptjs, HTTP-only cookies |
| Validation | Express Validator, Validator.js |
| Security | Helmet, CORS, Express Rate Limit |
| Testing | Vitest, Supertest |
| Code Quality | ESLint |
| Version Control | Git, GitHub |
| AI Development Tool | Code0 VS Code Extension |

---

## Application Architecture

JobFlow follows a modular, layered architecture that separates presentation, API communication, business logic, validation, and database operations.

```mermaid
flowchart TD
    A[React User Interface] --> B[Redux Toolkit and RTK Query]
    B --> C[Express REST API]
    C --> D[Authentication and Validation Middleware]
    D --> E[Controllers]
    E --> F[Service Layer]
    F --> G[Mongoose Models]
    G --> H[(MongoDB)]
```

### Frontend Architecture

- Feature-based organization for authentication, applications, dashboard, and interviews.
- Centralized API configuration using RTK Query.
- Automatic cache invalidation after successful mutations.
- Reusable components for forms, modals, loading states, and status indicators.
- Protected and public route handling.
- Lazy-loaded page components.

### Backend Architecture

- RESTful API endpoints.
- Separate routes, controllers, services, models, and validators.
- Centralized error handling.
- Environment configuration validation.
- Authentication and ownership-based authorization.
- Separation of Express application initialization from server startup.
- Graceful database and server shutdown handling.

---

## Project Structure

```text
jobflow-mern/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── api/
│   │   ├── app/
│   │   ├── components/
│   │   ├── features/
│   │   │   ├── auth/
│   │   │   ├── applications/
│   │   │   ├── dashboard/
│   │   │   └── interviews/
│   │   ├── hooks/
│   │   ├── pages/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── .env.example
│   └── package.json
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── validators/
│   ├── utils/
│   ├── tests/
│   ├── app.js
│   ├── server.js
│   ├── vitest.config.js
│   ├── .env.example
│   └── package.json
│
├── docs/
│   ├── screenshots/
│   └── code0-experience.md
│
├── .gitignore
└── README.md
```

---

## Getting Started

### Prerequisites

Ensure the following are installed or available:

- Node.js 22.12+ or a compatible newer LTS release.
- npm.
- Git.
- MongoDB Atlas account or a local MongoDB instance.

### 1. Clone the Repository

```bash
git clone https://github.com/srudhi6383/jobflow-mern.git
cd jobflow-mern
```

### 2. Configure the Backend

```bash
cd server
npm ci
```

Create a `.env` file using the provided `.env.example`.

Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

macOS or Linux:

```bash
cp .env.example .env
```

Configure the MongoDB connection string and JWT secret.

A secure JWT secret can be generated using:

```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

Start the backend development server:

```bash
npm run dev
```

The backend runs at:

```text
http://localhost:5000
```

Verify the backend:

```text
http://localhost:5000/api/health
```

Verify the database connection:

```text
http://localhost:5000/api/health/db
```

### 3. Configure the Frontend

Open a second terminal from the project root.

```bash
cd client
npm ci
```

Create a `.env` file using `.env.example`.

Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

macOS or Linux:

```bash
cp .env.example .env
```

Start the frontend:

```bash
npm run dev
```

Open the application:

```text
http://localhost:5173
```

Register a new account to begin using JobFlow.

No predefined credentials or database seed are required.

---

## Environment Variables

### Backend

Create `server/.env`:

```env
PORT=5000
NODE_ENV=development
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_jwt_secret
CLIENT_URL=http://localhost:5173
MONGO_TEST_URI=your_separate_test_database_connection_string
```

| Variable | Description |
|---|---|
| PORT | Backend server port |
| NODE_ENV | Application environment |
| MONGO_URI | MongoDB application database connection |
| JWT_SECRET | Secret used for signing and verifying JWTs |
| CLIENT_URL | Allowed frontend origin |
| MONGO_TEST_URI | Separate MongoDB connection used for integration tests |

Use a MongoDB database named `jobflow` for application data and a separate database named `jobflow_test` for automated testing.

The test database connection is required when running backend tests, but not for normal application usage.

### Frontend

Create `client/.env`:

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

| Variable | Description |
|---|---|
| VITE_API_BASE_URL | Base URL of the backend REST API |

Actual environment files and credentials must not be committed to version control.

---

## API Documentation

Base URL:

```text
http://localhost:5000/api
```

### Authentication

| Method | Endpoint | Description | Authentication |
|---|---|---|---|
| POST | `/auth/register` | Register a new user | No |
| POST | `/auth/login` | Authenticate a user | No |
| GET | `/auth/me` | Retrieve current user | Yes |
| POST | `/auth/logout` | Clear authentication cookie | No |

### Applications

| Method | Endpoint | Description | Authentication |
|---|---|---|---|
| GET | `/applications` | Retrieve applications | Yes |
| POST | `/applications` | Create an application | Yes |
| GET | `/applications/:id` | Retrieve an application | Yes |
| PATCH | `/applications/:id` | Update an application | Yes |
| DELETE | `/applications/:id` | Delete an application | Yes |

### Dashboard

| Method | Endpoint | Description | Authentication |
|---|---|---|---|
| GET | `/dashboard/stats` | Retrieve dashboard statistics | Yes |

### Health

| Method | Endpoint | Description | Authentication |
|---|---|---|---|
| GET | `/health` | API health check | No |
| GET | `/health/db` | Database health check | No |

### Application Query Parameters

The applications endpoint supports:

| Parameter | Description |
|---|---|
| search | Search company, position, or location |
| status | Filter by application status |
| priority | Filter by priority |
| jobType | Filter by employment type |
| workMode | Filter by work mode |
| page | Page number |
| limit | Number of results per page |
| sortBy | Supported field used for sorting |
| sortOrder | `asc` or `desc` |

Example:

```http
GET /api/applications?status=Applied&page=1&limit=10&sortBy=createdAt&sortOrder=desc
```

### Authentication and Request Headers

Authentication is managed through an HTTP-only cookie.

For requests made from an API client, retain the authentication cookie returned by the registration or login endpoint.

State-changing requests require the following header:

```http
X-JobFlow-Request: true
```

JSON requests should also include:

```http
Content-Type: application/json
```

The frontend automatically includes credentials and the required custom header through its centralized RTK Query configuration.

### Example Application Request

```json
{
  "company": "Example Company",
  "position": "Frontend Developer",
  "location": "Bengaluru",
  "jobType": "Full-time",
  "workMode": "Hybrid",
  "status": "Applied",
  "priority": "High",
  "appliedDate": "2026-12-01"
}
```

Interview and follow-up scheduling is handled by updating the corresponding application date fields.

To cancel a scheduled event, update its date field to `null`.

### API Response Format

Successful response:

```json
{
  "success": true,
  "message": "Application created successfully",
  "data": {}
}
```

Validation error response:

```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [
    {
      "field": "company",
      "message": "Validation error message"
    }
  ]
}
```

The response examples are illustrative. Actual response fields depend on the endpoint.

---

## Security

The application implements the following security measures:

- Password hashing using bcrypt with 12 salt rounds.
- JWT authentication with signature, issuer, audience, and expiration validation.
- HTTP-only authentication cookies.
- SameSite cookie protection.
- Secure cookies in production mode.
- Restricted CORS configuration.
- Custom request-header and origin checks for state-changing requests.
- API and authentication rate limiting.
- Helmet security headers.
- Request body size limits.
- Server-side input validation.
- Allowlisted application update fields.
- Escaped regular expressions for application search.
- Validated MongoDB identifiers.
- User-specific ownership checks for application operations.
- User-specific dashboard aggregation.
- Generic invalid-credentials responses.
- Environment-based secret management.
- Centralized error handling without exposing internal production errors.

Passwords are not returned in authentication responses, and authentication tokens are not stored in browser localStorage.

---

## Testing

Backend integration tests are implemented using Vitest and Supertest.

Tests use a separate MongoDB database named `jobflow_test` to avoid modifying application data.

### Run Backend Tests

From the project root:

```bash
cd server
npm ci
npm test
```

Ensure `MONGO_TEST_URI` is configured before running the tests.

Use a dedicated test database and preferably a database user restricted to that database.

The test suites create and delete test records as part of their setup and cleanup.

### Test Results

| Test Suite | Passing Tests |
|---|---:|
| Authentication | 15 |
| Application Management | 29 |
| Dashboard Statistics | 13 |
| Health and Middleware | 6 |
| **Total** | **63** |

Test coverage includes:

- Registration and authentication.
- Password validation and hashing.
- Duplicate email handling.
- Invalid and expired authentication tokens.
- Deleted-user authentication checks.
- Application CRUD operations.
- Search, filtering, sorting, and pagination.
- User data isolation.
- Invalid input handling.
- Request-header and origin validation.
- Dashboard statistics.
- Interview and follow-up filtering.
- Date clearing.
- API health and security middleware.

### Test Evidence

![Backend Test Results](docs/screenshots/backend-final-test-results.png)

### Frontend Code Quality

```bash
cd client
npm run lint
npm run build
```

Preview the production build:

```bash
npm run preview -- --port 5173 --strictPort
```

Keep the backend running while previewing the frontend.

The frontend was also manually verified for authentication, application management, scheduling, analytics, responsive layouts, and logout functionality.

---

## Performance Optimization

The following optimizations were implemented:

- Route-level lazy loading using React.lazy and Suspense.
- Code splitting through Vite.
- RTK Query caching and cache invalidation.
- Debounced application search.
- Server-side filtering and pagination.
- MongoDB indexes for frequently queried fields.
- Parallel dashboard database queries.
- Avoidance of unnecessary full-screen loading during background authentication requests.
- Application-level error boundary.

### Production Build Improvement

| Metric | Before Optimization | After Optimization |
|---|---:|---:|
| Main JavaScript bundle | 828.42 KB | 383.09 KB |
| Gzipped main bundle | 245.88 KB | 124.28 KB |

The main JavaScript bundle size was reduced by approximately **53.76%** through route-level lazy loading and code splitting.

These measurements represent the main JavaScript bundle, not the total size of all generated chunks or a measured page-load speed improvement.

---

## AI-Assisted Development with Code0

Code0 was used throughout the development process as an AI-assisted engineering tool.

The following five activities were performed:

| Activity | Purpose |
|---|---|
| Activity 1 | Project architecture review |
| Activity 2 | Backend architecture and security review |
| Activity 3 | Server runtime debugging |
| Activity 4 | Authentication and security review |
| Activity 5 | Final full-stack submission-readiness review |

AI-generated recommendations were independently evaluated before implementation.

Relevant suggestions were accepted, incorrect or unnecessary recommendations were rejected, and improvements outside the assessment scope were deferred.

Changes were verified through source-code inspection, automated integration tests, production builds, linting, and manual testing.

Detailed prompts, findings, implementation decisions, and verification evidence are available in:

[Code0 Development Experience](docs/code0-experience.md)

### Final Code0 Review

![Code0 Final Review](docs/screenshots/code0-final-project-review.png)

---

## Deployment

JobFlow is deployed using a cloud-based architecture.

| Component | Hosting Platform |
|---|---|
| React Frontend | Vercel |
| Express Backend | Render |
| Database | MongoDB Atlas |
| Source Control | GitHub |

### Production Architecture

```mermaid
flowchart LR
    A[User Browser] --> B[Vercel Frontend]
    B -->|Same-origin API Proxy| C[Render Backend]
    C --> D[(MongoDB Atlas)]
```

### Production Configuration

- Vercel API rewrites forward API requests to the Render backend.
- React Router navigation and direct URL access are supported.
- HTTP-only authentication cookies are retained in production.
- HTTPS and secure production cookies are enabled.
- Production environment variables are managed through hosting dashboards.
- MongoDB Atlas provides persistent cloud database storage.
- The deployed application operates independently of local development servers.

### Production Verification

The deployed application was manually verified for:

- User registration and login.
- Authentication persistence after page refresh.
- Application creation, editing, deletion, searching and filtering.
- Interview and follow-up scheduling.
- Dashboard and analytics updates.
- Logout and subsequent login.
- Data persistence across browser sessions.
- User-specific data isolation.
- Direct route access and page refreshes.

All 21 production verification checks passed.

---

## Design Decisions and Known Limitations

- **Authentication:** JWTs expire after seven days. Logout clears the browser cookie but does not revoke previously copied tokens before expiration.

- **Account management:** Profile information is read-only. Profile editing, password changes, and account deletion are outside the current implementation scope.

- **Interview scheduling:** Each application stores one interview date and one follow-up date. Rescheduling replaces the previous date rather than maintaining a permanent event history.

- **Analytics:** Percentages represent the current distribution of application statuses rather than historical conversion rates.

- **Pagination:** Application management uses server-side offset pagination. The interview page retrieves applications across multiple pages, which could be optimized for larger datasets.

- **Notifications:** Scheduled events are displayed within the application. Automated email and push reminders are not implemented.

- **Testing:** Automated tests focus on backend integration. Frontend functionality is verified through manual testing, linting, and production builds.

- **Deployment:** The application is deployed using Vercel, Render, and MongoDB Atlas. A same-origin API proxy supports cookie-based authentication. The free-tier backend may experience cold-start delays after periods of inactivity.

---


