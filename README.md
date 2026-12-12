# MERN Stack Projects

Four full stack applications built with **MongoDB, Express, React and Node.js**. Each project has a React frontend, a REST API backend and a MongoDB Atlas database, and each one is deployed.

For a larger project with authentication, role-based access and AI integration, see **Smart Support Desk**:
[frontend](https://github.com/maha2424/support-desk-frontend) · [backend](https://github.com/maha2424/support-desk-backend)

## Projects

| Project | What it does | Live demo | API |
|---|---|---|---|
| **Task Manager** | Create, update, complete and delete tasks | [Open](TASK-MANAGER-LIVE-LINK) | [API](TASK-MANAGER-API-LINK) |
| **Notes App** | Write, edit and organize personal notes | [Open](NOTES-LIVE-LINK) | [API](NOTES-API-LINK) |
| **Expense Tracker** | Record expenses and keep track of spending | [Open](EXPENSE-LIVE-LINK) | [API](EXPENSE-API-LINK) |
| **Job Tracker** | Track job applications and their status | [Open](JOB-TRACKER-LIVE-LINK) | [API](JOB-TRACKER-API-LINK) |

> The backends run on Render's free tier and sleep when idle, so the first request can take up to a minute.

## Tech Stack

- **Frontend:** React, deployed on **Vercel**
- **Backend:** Node.js and Express REST APIs, deployed on **Render**
- **Database:** MongoDB Atlas with Mongoose
- **Tools:** Git and GitHub, Postman for API testing

## What These Projects Show

- Building and consuming REST APIs (create, read, update, delete)
- Connecting a React frontend to an Express backend
- Modelling data with Mongoose schemas
- Using environment variables for configuration and secrets
- Deploying a full stack app across Vercel, Render and MongoDB Atlas

## Repository Structure

```
mern_projects/
├── task-manager/
├── notes-app/
├── expense-tracker/
└── job-tracker/
```

Each project folder contains its own `client` (React) and `server` (Express) code.

## Running a Project Locally

**Prerequisites:** Node.js 18+ and a MongoDB Atlas connection string.

```bash
git clone https://github.com/maha2424/mern_projects.git
cd mern_projects/<project-folder>

# backend
cd server
npm install
cp .env.example .env     # add your MongoDB connection string
npm run dev

# frontend (in a second terminal)
cd client
npm install
npm run dev
```

Environment variables hold the database connection string and the backend URL. Real values are never committed.

## Author

**maha2424** · Full Stack Developer (React, Node.js, MongoDB)
