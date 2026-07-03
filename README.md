# Task Tracker (MERN Stack)

A full-stack task management app — create, track, filter, and organize tasks through a REST API backed by MongoDB, with a React SPA frontend.

## Tech Stack

- **Frontend:** React 19 (Vite), Tailwind CSS v4, lucide-react
- **Backend:** Node.js, Express.js
- **Database:** MongoDB (Mongoose)

## Features

### Core (assignment requirements)
- Full CRUD on tasks — create, view, update, delete
- Client-side **and** server-side form validation (express-validator + Mongoose schema rules)
- REST API with proper status codes, centralized error handling
- MongoDB persistence via Mongoose
- Fully responsive UI, mobile through desktop
- No page reloads — every action updates client-side state directly

### Bonus
- **Filtering** — by status and priority
- **Sorting** — newest/oldest, due date, priority (weighted so High > Medium > Low, not alphabetical), title
- **Search** — debounced title search
- **Notifications** — toast system built on React Context (no external library)
- **Reusable components** — Button, form fields, Modal, TaskCard, Loader, EmptyState
- **Environment variables** — used on both frontend and backend
- Extras: one-click status cycling on each card, overdue indicator, live completion count in the header

## Project Structure

```
task-tracker/
├── backend/
│   ├── config/db.js
│   ├── controllers/taskController.js
│   ├── middleware/{validateTask,errorHandler}.js
│   ├── models/Task.js
│   ├── routes/taskRoutes.js
│   ├── server.js
│   └── .env.example
└── frontend/
    ├── src/
    │   ├── components/        # TaskCard, TaskForm, TaskList, FilterBar, Modal, ui/*
    │   ├── context/ToastContext.jsx
    │   ├── hooks/useTasks.js
    │   ├── services/api.js
    │   ├── App.jsx
    │   └── main.jsx
    └── .env.example
```

## API Reference

Base path: `/api/tasks`

| Method | Route | Description |
|---|---|---|
| GET | `/` | List tasks. Query params: `status`, `priority`, `search`, `sortBy` (`createdAt`\|`dueDate`\|`priority`\|`title`\|`status`), `order` (`asc`\|`desc`) |
| GET | `/:id` | Get one task |
| POST | `/` | Create a task |
| PUT | `/:id` | Update a task |
| DELETE | `/:id` | Delete a task |

Task fields: `title` (required, 3–100 chars), `description` (optional, ≤500 chars), `status` (`todo`\|`in-progress`\|`completed`), `priority` (`low`\|`medium`\|`high`), `dueDate` (optional).

All responses follow `{ success, data }` or `{ success: false, message, errors? }`.

## Run Locally

**Backend**
```bash
cd backend
npm install
cp .env.example .env      # set MONGO_URI to your Atlas connection string
npm run dev                # http://localhost:5000
```

**Frontend** (new terminal)
```bash
cd frontend
npm install
cp .env.example .env      # defaults to http://localhost:5000/api, already set
npm run dev                # http://localhost:5173
```