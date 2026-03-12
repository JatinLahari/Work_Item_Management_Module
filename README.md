# 📋 Work Item Management Module

A full-stack web application for managing work items / tasks across a team. It provides a clean interface to **create, view, update, filter, and delete** work items with support for priorities, statuses, assignees, due dates, and tags.

---

## 🚀 Tech Stack

| Layer | Technology |
|---|---|
| **Frontend** | React 19, Vite, Tailwind CSS, React Router v7 |
| **Backend** | Node.js, Express 5, MongoDB, Mongoose |
| **Validation** | express-validator |
| **HTTP Client** | Axios |

---

## ✨ Features

- 📝 **Create & Edit Work Items** — Form-based UI to add new items or update existing ones
- 📋 **Work Item List** — Paginated/load-more list with visual status badges and priority indicators
- 🔍 **Filter & Search** — Filter items by status, priority, and free-text search
- 📄 **Item Detail View** — Full detail page for each work item
- ✅ **Quick Status Update** — Update a work item's status with a single PATCH call
- 🗑️ **Delete with Confirmation** — Modal-guarded delete to prevent accidental removal
- 🏷️ **Tags Support** — Assign multiple tags to each work item
- 👤 **Assignee Tracking** — Track who is responsible for each item
- 📅 **Due Dates** — Set and display due dates on items

---

## 📁 Project Structure

```
Work Item Management Module/
├── backend/                  # Express REST API
│   ├── src/
│   │   ├── app.js            # Entry point
│   │   ├── config/           # Database connection
│   │   ├── controllers/      # Route handler logic
│   │   ├── middleware/       # Validation & error handling
│   │   ├── models/           # Mongoose schemas
│   │   ├── routes/           # Route definitions
│   │   └── services/         # Business logic layer
│   ├── .env.example
│   └── package.json
│
├── frontend/                 # React + Vite SPA
│   ├── src/
│   │   ├── App.jsx           # Root component & routing
│   │   ├── api/              # Axios API calls
│   │   ├── components/       # Reusable UI components
│   │   ├── hooks/            # Custom React hooks
│   │   └── pages/            # Page-level components
│   ├── .env.example
│   └── package.json
│
└── README.md
```

---

## 🗄️ Data Model — `WorkItem`

| Field | Type | Options / Default |
|---|---|---|
| `title` | String | Required |
| `description` | String | Default: `""` |
| `status` | String (enum) | `todo` · `in-progress` · `review` · `done` — Default: `todo` |
| `priority` | String (enum) | `low` · `medium` · `high` · `critical` — Default: `medium` |
| `dueDate` | Date | Default: `null` |
| `assignedTo` | String | Default: `""` |
| `tags` | [String] | Default: `[]` |
| `createdAt` | Date | Auto (timestamps) |
| `updatedAt` | Date | Auto (timestamps) |

> A compound text index is created on `title`, `description`, and `assignedTo` for full-text search support.

---

## 🔌 API Endpoints

Base URL: `http://localhost:5000/api`

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/work-items` | Create a new work item |
| `GET` | `/work-items` | Get all work items (supports filters) |
| `GET` | `/work-items/:id` | Get a single work item by ID |
| `PUT` | `/work-items/:id` | Update a work item |
| `PATCH` | `/work-items/:id/status` | Update the status of a work item |
| `DELETE` | `/work-items/:id` | Delete a work item |

---

## 🖥️ Frontend Pages & Routes

| Route | Page Component | Description |
|---|---|---|
| `/` | `WorkItemListPage` | List all work items with filters |
| `/items/new` | `WorkItemFormPage` | Create a new work item |
| `/items/:id` | `WorkItemDetailsPage` | View details of a work item |
| `/items/:id/edit` | `WorkItemFormPage` | Edit an existing work item |

---

## ⚙️ Setup & Installation

### Prerequisites

- [Node.js](https://nodejs.org/) v18+
- [MongoDB](https://www.mongodb.com/) (local or Atlas)
- npm

---

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd "Work Item Management Module"
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file by copying the example:

```bash
cp .env.example .env
```

Configure your `.env`:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/workitems
CLIENT_URL=http://localhost:5173
```

Start the backend server:

```bash
# Development (with auto-reload)
npm run dev

# Production
npm start
```

---

### 3. Frontend Setup

```bash
cd frontend
npm install
```

Create a `.env` file by copying the example:

```bash
cp .env.example .env
```

Configure your `.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend dev server:

```bash
npm run dev
```

The app will be available at **http://localhost:5173**

---

## 🧩 Key Frontend Components

| Component | Description |
|---|---|
| `WorkItemCard` | Card UI for a single work item in the list |
| `WorkItemForm` | Shared form for creating and editing work items |
| `FilterBar` | Search, status, and priority filter controls |
| `StatusBadge` | Color-coded badge displaying item status |
| `ConfirmModal` | Reusable confirmation dialog for destructive actions |
| `LoadMoreButton` | Trigger for paginated loading |
| `Loader` | Loading spinner component |
| `EmptyState` | Displayed when no items match the filters |
| `ErrorAlert` | Displays API or validation errors |

---

## 📜 Available Scripts

### Backend

| Command | Description |
|---|---|
| `npm run dev` | Start with nodemon (hot reload) |
| `npm start` | Start in production mode |

### Frontend

| Command | Description |
|---|---|
| `npm run dev` | Start Vite dev server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |
