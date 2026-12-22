# Trackly – Job Application Tracker

A MERN-stack application that helps students and job seekers organise job applications, monitor recruitment progress, and keep important job details in one place.

## Features

- Create, view, update and delete job applications (CRUD).
- Track Applied, Interview, Offer, Rejected and Wishlist statuses.
- Search applications by company or role and filter by status.
- Dashboard summary for total applications, active progress, interviews and offers.
- Store company, role, application date, job URL and notes in MongoDB.
- Responsive interface with form validation, loading, empty and error states.
- Backend validation, safe error responses, Helmet security headers and API rate limiting.

## Technology

- React 18 and Vite
- Node.js and Express.js
- MongoDB and Mongoose
- Lucide React icons

## Architecture

```text
job-application-tracker/
├── client/                 # React UI
│   └── src/
│       ├── App.jsx         # Dashboard, application list and modal workflows
│       └── styles.css
└── server/                 # Express REST API
    └── src/
        ├── config/db.js    # MongoDB connection
        ├── models/         # Mongoose schemas
        ├── controllers/    # Business logic
        ├── routes/         # API routes
        ├── middleware/     # 404 and error handling
        ├── app.js
        └── server.js
```

## API endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | API health check |
| GET | `/api/applications` | List applications; supports `search` and `status` query parameters |
| GET | `/api/applications/stats` | Dashboard totals by status |
| POST | `/api/applications` | Create an application |
| PUT | `/api/applications/:id` | Update an application |
| DELETE | `/api/applications/:id` | Delete an application |

Example POST body:

```json
{
  "company": "Frigga Cloud",
  "role": "Software Developer Intern",
  "status": "Applied",
  "appliedDate": "2026-12-21",
  "jobUrl": "https://example.com/jobs/123",
  "notes": "Completed practical assessment"
}
```

## Setup and run locally

### Prerequisites

- Node.js 18 or later and npm
- MongoDB Community Server running locally, or a MongoDB Atlas connection string
- VS Code (install the Code0 extension for the assessment's AI-tool requirement)

### 1. Backend

```bash
cd server
npm install
```

Copy `.env.example` to `.env` and set your MongoDB connection string:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/job_application_tracker
CLIENT_URL=http://localhost:5173
```

Then run:

```bash
npm run dev
```

### 2. Frontend

In a second terminal:

```bash
cd client
npm install
npm run dev
```

Open http://localhost:5173. The frontend calls the API at `http://localhost:5000/api` by default. To change it, define `VITE_API_URL` in `client/.env` (for example `VITE_API_URL=http://localhost:5000/api`).

## Testing and verification

- Backend test: `cd server && npm test`.
- Frontend production build: `cd client && npm run build`.
- API health check: open `http://localhost:5000/api/health`.
- Manually verify create, list, search, filter, update and delete workflows in the browser.
- Verify persistence by restarting the server and confirming saved records remain in MongoDB.
- Verify validation by submitting an empty company or role, and verify a bad ID returns HTTP 400.

**Important:** Run the commands above in your environment before claiming that tests/build passed. The included automated test is a small health-contract unit test; full API/database integration tests should be run against a test MongoDB instance before production use.

## Code0 AI development experience

The assessment requires 3–5 real Code0-assisted activities. Complete this section truthfully after using the Code0 extension in VS Code. Do not claim the extension was used unless you actually used it.

Suggested activity log format:

1. **Project understanding:** Prompt Code0 to explain the folder structure and request/response flow. Independently verify the explanation against `client/src/App.jsx` and the Express route/controller files. Record the actual outcome.
2. **React component development:** Ask Code0 to review the application form and dashboard state flow. Independently test required fields, add/edit flows and loading/error states. Record changes accepted or rejected.
3. **API and database integration:** Ask Code0 to explain the Mongoose schema and CRUD endpoints. Verify each endpoint with the browser or an API client and inspect saved documents in MongoDB.
4. **Debugging:** Use Code0 to help investigate one real issue encountered during local execution. Record the issue, suggestion, fix and retest result.
5. **Code review/testing:** Ask Code0 to review validation, error handling and maintainability. Independently run tests/build and document any remaining limitations.

| Date | Activity | Code0 suggestion | Independent verification | Final outcome |
|---|---|---|---|---|
| Fill after actual use | Project understanding | | | |
| Fill after actual use | React UI | | | |
| Fill after actual use | API/database | | | |
| Fill after actual use | Debugging | | | |
| Fill after actual use | Review/testing | | | |

## Known limitations

- This assessment version is a single-user local tracker; authentication and user-specific access control are not implemented.
- No automated browser/end-to-end tests are included.
- The sample API rate limit and CORS origin should be configured for the deployment environment.
- A production deployment should add authentication, pagination, stronger URL validation, logging and integration tests.

## Screenshots / demo

Add screenshots after running the application, for example `docs/dashboard.png`, and embed them here:

```md
![Trackly dashboard](docs/dashboard.png)
```

## Submission checklist

- [ ] Run locally and verify all CRUD workflows.
- [ ] Add real screenshots or a short demo recording.
- [ ] Complete the Code0 activity log based on actual usage.
- [ ] Push this folder to a **public** GitHub repository.
- [ ] Add the repository URL and demo URL to the submission email.
