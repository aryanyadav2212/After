# AFTER — Collaborative Workspace

AFTER is a full-stack collaborative workspace application designed to help users organize their work through organizations, team membership, and task management.

It combines a React and TypeScript frontend with a Node.js and Express backend, using MongoDB for persistent data storage.

## Features

- **Authentication** — User registration and login with JWT-based authentication.
- **Organization Management** — Create and manage organizations.
- **Team Collaboration** — Manage organization members.
- **Task Management** — Create, assign, and manage tasks.
- **Role-Based Authorization** — Control access to organization-level operations.
- **REST API** — Backend endpoints for authentication, organizations, and tasks.

## Tech Stack

| Category | Technologies |
|---|---|
| Frontend | React, TypeScript |
| Styling | Tailwind CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcrypt |
| Validation | Zod |
| HTTP Client | Axios |
| Build Tools | Vite |

## Project Structure

```text
After/
├── backend/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── index.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
└── README.md
```

*Adjust the directory tree to match the actual source structure.*

## Getting Started

### Prerequisites

- Node.js
- npm
- MongoDB database or MongoDB Atlas account

### 1. Clone the repository

```bash
git clone https://github.com/aryanyadav2212/After.git
cd After
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend directory:

```env
PORT=3000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

Start the backend:

```bash
node index.js
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL provided by Vite.

*Verify the environment variable names, entry point, and API configuration against the implementation before publishing.*

## Architecture

```text
┌──────────────────────────┐
│      React Frontend      │
│       TypeScript         │
└────────────┬─────────────┘
             │
             │ HTTP Requests
             ▼
┌──────────────────────────┐
│      Express Backend     │
│                          │
│   Routes & Middleware    │
│   Authentication         │
│   Authorization          │
│   Business Logic         │
└────────────┬─────────────┘
             │
             ▼
┌──────────────────────────┐
│         MongoDB          │
│                          │
│   Users                  │
│   Organizations          │
│   Tasks                  │
└──────────────────────────┘
```

## Engineering Concepts

- REST API design and integration.
- Backend architecture using routes, middleware, and models.
- MongoDB data modelling with Mongoose.
- JWT authentication and authorization.
- React component architecture.
- Environment-based application configuration.

## Future Improvements

- Automated backend and frontend testing.
- API documentation.
- CI/CD integration.
- Deployment and production monitoring.
- Real-time collaboration.
- Advanced task filtering and organization workflows.

## Author

**Aryan Yadav**

- GitHub: [@aryanyadav2212](https://github.com/aryanyadav2212)
- Repository: [AFTER](https://github.com/aryanyadav2212/After)

---

Built with a focus on practical full-stack engineering.
