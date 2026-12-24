# ApplyTrack — Job & Internship Application Tracker

ApplyTrack is a MERN-stack application that helps students and job seekers organize job and internship applications in one place.

## Features
- User registration and login with hashed passwords and JWT authentication.
- Personal dashboard with total applications, in-progress applications, interviews and offers.
- Create, view, update and delete applications.
- Search by company or role and filter by application status.
- Input validation, API error handling, authentication middleware and request rate limiting.
- Responsive React interface.

## Technology
- MongoDB and Mongoose
- Express.js and Node.js
- React.js and Vite
- JWT and bcryptjs
- Axios, Lucide React, CSS
- Node.js built-in test runner

## Architecture
```text
React (Vite) -> Axios -> Express REST API -> Mongoose -> MongoDB
                         |
                         +-- Auth routes (/api/auth)
                         +-- Application routes (/api/applications)
                         +-- JWT authentication middleware
                         +-- Central error handler
```

## Requirements
- Node.js 18 or newer
- npm
- MongoDB local server or a MongoDB Atlas connection string

## Setup

### 1. Backend
```bash
cd backend
npm install
```
Copy `.env.example` to `.env` and set `MONGODB_URI` and a long random `JWT_SECRET`.
```bash
npm run dev
```
The API runs at `http://localhost:5000`. Health check: `http://localhost:5000/api/health`.

### 2. Frontend
Open a second terminal:
```bash
cd frontend
npm install
```
Copy `.env.example` to `.env` (the default API URL is `http://localhost:5000/api`).
```bash
npm run dev
```
Open the local URL printed by Vite, normally `http://localhost:5173`.

## API overview

| Method | Endpoint | Purpose | Authentication |
|---|---|---|---|
| POST | `/api/auth/register` | Create account | No |
| POST | `/api/auth/login` | Sign in | No |
| GET | `/api/auth/me` | Current user | Yes |
| GET | `/api/applications` | List/search/filter applications | Yes |
| POST | `/api/applications` | Create application | Yes |
| PATCH | `/api/applications/:id` | Update application | Yes |
| DELETE | `/api/applications/:id` | Delete application | Yes |
| GET | `/api/health` | API health check | No |

Protected routes require `Authorization: Bearer <token>`.

## Testing
Run backend validation tests:
```bash
cd backend
npm test
```
Also manually verify:
1. Register a new account and log in.
2. Add an application with valid details.
3. Edit its status and confirm the dashboard counters update.
4. Search by company and filter by status.
5. Delete an application and confirm it disappears.
6. Try invalid email, short password, missing company/role and malformed job URL.
7. Log out and log back in; verify that another user cannot access the first user's records.

## Known limitations
- JWT is stored in browser localStorage in this assessment version. A production deployment should consider secure, HttpOnly cookies and CSRF protections.
- No password reset, email verification, file uploads or calendar notifications.
- Automated tests currently cover core application input validation; API/database integration tests should be added before production deployment.
- MongoDB and the backend must be running for the app to load and save data.

## Screenshots / demo
Add screenshots to `screenshots/` and embed them here after running the app:
```md
![ApplyTrack dashboard](screenshots/dashboard.png)
```
A short screen recording can also be linked here.

## AI development experience — Code0
**Important:** Fill this section only after performing the activities in Code0. Do not claim activities that were not actually completed.

| Activity | Prompt / task used in Code0 | What I independently verified | Outcome |
|---|---|---|---|
| 1. Architecture understanding | [Add your actual prompt] | [Add files/flows you checked] | [Actual outcome] |
| 2. API and database review | [Add your actual prompt] | [Add endpoint/schema checks] | [Actual outcome] |
| 3. Authentication and validation | [Add your actual prompt] | [Add tests/manual checks] | [Actual outcome] |
| 4. Debugging and error handling | [Add your actual prompt] | [Add bug and reproduction/fix] | [Actual outcome] |
| 5. Test coverage review | [Add your actual prompt] | [Add tests you ran] | [Actual outcome] |

## Security notes
- Passwords are hashed with bcrypt before storage.
- JWT-protected application routes identify the owner from the verified token.
- Database queries for application updates and deletes include the authenticated user's ID.
- Helmet sets common HTTP security headers and authentication endpoints are rate limited.
- Never commit `.env` files or real secrets to GitHub.
