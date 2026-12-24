# ApplyTrack – Job & Internship Application Tracker

ApplyTrack is a full-stack MERN application designed to help students and job seekers manage their job and internship applications efficiently. It provides a centralized dashboard to track application progress, interviews, offers and important application details.

## 1. Features

- **User Authentication:** Secure registration and login using hashed passwords and JWT authentication.
- **Personal Dashboard:** View total applications, applications in progress, interviews and offers.
- **Application Management:** Create, view, update and delete job or internship applications.
- **Search and Filtering:** Search applications by company or role and filter by application status.
- **Input Validation:** Validate user inputs and application details.
- **Error Handling:** Centralized API error handling and authentication middleware.
- **Rate Limiting:** Protect API endpoints against excessive requests.
- **Responsive UI:** Clean and responsive React interface.

## 2. Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, Vite, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcryptjs |
| HTTP Client | Axios |
| Icons | Lucide React |
| Testing | Node.js Built-in Test Runner |
| Version Control | Git and GitHub |
| AI Development Tool | Code0 VS Code Extension |

## 3. Application Architecture

ApplyTrack follows a modular MERN stack architecture.

```text
             React Frontend (Vite)
                       |
                     Axios
                       |
                Express REST API
                       |
          +------------+-------------+
          |            |             |
      Auth Routes  Application   Middleware
       /api/auth    Routes       (JWT, Errors)
                    /api/
                 applications
                       |
                  Mongoose ODM
                       |
                   MongoDB
```

The frontend communicates with the backend through REST APIs. Express handles requests, authentication and validation, while Mongoose manages database operations in MongoDB.

## 4. Project Structure

```text
ApplyTrack/
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── middleware/
│   │   ├── models/
│   │   └── routes/
│   ├── tests/
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── api.js
│   │   ├── main.jsx
│   │   └── styles.css
│   └── package.json
│
├── screenshots/
├── .gitignore
└── README.md
```

## 5. Requirements

- Node.js 18 or newer
- npm
- MongoDB local server or MongoDB Atlas account
- Git

## 6. Installation and Setup

### Step 1: Clone the Repository

```bash
git clone https://github.com/RamchandraKandi/ApplyTrack.git
cd ApplyTrack
```

### Step 2: Configure the Backend

```bash
cd backend
npm install
```

Create a `.env` file using `.env.example` as a template.

Configure the following environment variables:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_long_random_secret
CLIENT_URL=http://localhost:5174
NODE_ENV=development
```

Start the backend:

```bash
npm run dev
```

Backend API:

`http://localhost:5000`

Health check:

`http://localhost:5000/api/health`

### Step 3: Configure the Frontend

Open another terminal:

```bash
cd frontend
npm install
```

Create a `.env` file using `.env.example` as a template.

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Open the local URL displayed by Vite, normally:

`http://localhost:5173`

## 7. API Endpoints

| Method | Endpoint | Description | Authentication |
|---|---|---|---|
| POST | `/api/auth/register` | Register a new user | No |
| POST | `/api/auth/login` | User login | No |
| GET | `/api/auth/me` | Get current user | Yes |
| GET | `/api/applications` | List/search/filter applications | Yes |
| POST | `/api/applications` | Create an application | Yes |
| PATCH | `/api/applications/:id` | Update an application | Yes |
| DELETE | `/api/applications/:id` | Delete an application | Yes |
| GET | `/api/health` | API health check | No |

Protected endpoints require:

`Authorization: Bearer <token>`

## 8. Testing and Verification

Run backend tests:

```bash
cd backend
npm test
```

The following major workflows should be verified:

1. Register a new account and log in.
2. Add a job or internship application.
3. Update application details and status.
4. Search by company or role.
5. Filter applications by status.
6. Delete an application.
7. Verify that protected routes require authentication.
8. Test invalid inputs and error responses.
9. Verify that users cannot access another user's application records.

## 9. Application Screenshots

Screenshots of the working application are available in the `screenshots/` directory.

## 10. AI Development Experience – Code0

**AI Tool:** Code0 VS Code Extension by Frigga Cloud

Code0 was used as an AI-assisted development tool to support understanding, analysis and review of the ApplyTrack application.

### Development Activities

#### Activity 1: Project Architecture Analysis
- **Task:** Understand the overall MERN stack architecture.
- **Code0 Assistance:** Analyzed the React frontend, Express backend, MongoDB integration and communication between application components.
- **Independent Verification:** Inspected the project structure, API configuration and database connection.
- **Outcome:** Improved understanding of the full-stack application architecture.

#### Activity 2: Authentication Workflow
- **Task:** Understand user registration and login.
- **Code0 Assistance:** Reviewed JWT authentication, password hashing and protected API routes.
- **Independent Verification:** Tested registration, login and authenticated API access.
- **Outcome:** Verified the authentication workflow.

#### Activity 3: REST API Review
- **Task:** Understand job application management APIs.
- **Code0 Assistance:** Reviewed the Express routes for creating, retrieving, updating and deleting applications.
- **Independent Verification:** Tested application management through the frontend.
- **Outcome:** Improved understanding of REST API development and integration.

#### Activity 4: Validation and Error Handling
- **Task:** Review input validation and API error handling.
- **Code0 Assistance:** Examined validation requirements and possible API failure scenarios.
- **Independent Verification:** Reviewed backend validation tests and tested invalid inputs.
- **Outcome:** Improved understanding of reliable API development.

#### Activity 5: Code Quality and Security Review
- **Task:** Review code organization and security considerations.
- **Code0 Assistance:** Examined authentication middleware, environment configuration and project organization.
- **Independent Verification:** Inspected source files and checked that sensitive environment files were excluded from Git.
- **Outcome:** Improved awareness of secure and maintainable software development practices.

### Key Learnings

- Understanding AI-assisted software development.
- Improving familiarity with MERN stack architecture.
- Reviewing authentication and REST API implementation.
- Identifying validation and security considerations.
- Independently verifying AI-assisted suggestions through testing and source-code inspection.

## 11. Repository

**GitHub:** https://github.com/RamchandraKandi/ApplyTrack

---

**Developed as part of the Frigga Cloud Labs Software Developer Intern Technical Assessment.**