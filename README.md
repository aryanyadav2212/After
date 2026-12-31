# AFTER — Collaborative Workspace

AFTER is a full-stack collaborative workspace application designed to help users organize their work through organizations, team membership, and task management.

The project provides a React-based frontend and a REST API backend, with MongoDB for persistent data storage.

## Features

- **User authentication** — Sign up and sign in using JWT-based authentication.
- **Organization management** — Create and manage organizations.
- **Team collaboration** — Manage organization membership.
- **Task management** — Create, assign, and manage tasks within organizations.
- **Role-based access control** — Restrict organization-level operations based on user permissions.
- **REST API** — Backend endpoints for authentication, organizations, and tasks.

> Note: Keep only the features that are implemented and working in the current version.

## Tech Stack

| Layer | Technologies |
|---|---|
| Frontend | React, TypeScript |
| Styling | Tailwind CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JSON Web Tokens (JWT), bcrypt |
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

*Directory names are illustrative; adjust them to match the actual repository.*

## Getting Started

### Prerequisites

Make sure you have the following installed:

- Node.js
- npm
- MongoDB database (local or MongoDB Atlas)
- Git

### 1. Clone the repository

```bash
git clone https://github.com/aryanyadavpractical/After.git
cd After
```

### 2. Set up the backend

```bash
cd backend
npm install
```

Create a `.env` file in the backend directory:

```env
PORT=3000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

Replace the placeholder values with your own configuration.

Start the backend:

```bash
node index.js
```

### 3. Set up the frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL printed by Vite in your terminal.

*Check the frontend API configuration and backend environment variable names against the actual source before publishing these instructions.*

## Application Architecture

```text
                 ┌─────────────────────┐
                 │     React Client    │
                 │   (TypeScript)      │
                 └──────────┬──────────┘
                            │
                            │ HTTP / REST API
                            ▼
                 ┌─────────────────────┐
                 │   Express Server    │
                 │                     │
                 │ Authentication      │
                 │ Authorization       │
                 │ Business Logic      │
                 └──────────┬──────────┘
                            │
                            ▼
                 ┌─────────────────────┐
                 │      MongoDB        │
                 │                     │
                 │ Users               │
                 │ Organizations       │
                 │ Tasks               │
                 └─────────────────────┘
```

## Engineering Concepts

This project explores practical full-stack engineering concepts:

- Designing and consuming REST APIs.
- Structuring a backend using routes, middleware, and models.
- Managing application data with MongoDB and Mongoose.
- Implementing authentication and authorization.
- Connecting a React frontend to a backend API.
- Managing configuration through environment variables.

## Future Improvements

- Add automated backend and frontend tests.
- Improve API documentation.
- Add deployment and CI/CD workflows.
- Improve error handling and request validation.
- Add real-time collaboration features.
- Add more advanced task filtering and organization workflows.

## Contributing

Contributions, suggestions, and bug reports are welcome.

1. Fork the repository.
2. Create a feature branch.
3. Make your changes.
4. Submit a pull request.

## Author

**Aryan Yadav**

GitHub: [@aryanyadavpractical](https://github.com/aryanyadavpractical)

---

Built as a hands-on full-stack engineering project.
