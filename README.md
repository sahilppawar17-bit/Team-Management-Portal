# Smart Task & Team Management Portal

A premium, industry-level, full-stack Task and Team Management Portal built with React 19, Node.js, Express, and MongoDB. It features real-time KPI analytics, custom drag-and-drop Kanban boards, calendar event views, team collaborations, file attachments, and discussion comment threads.

---

## Technical Stack

### Frontend
- **Framework**: React 19 (Vite)
- **State Management**: Redux Toolkit (Slices + Thunks)
- **Styling**: Tailwind CSS with Glassmorphism accents
- **Animations**: Framer Motion
- **Form Validation**: React Hook Form & Zod
- **Charts**: Recharts
- **Icons**: Lucide React
- **Notifications**: React Hot Toast

### Backend
- **Server Engine**: Node.js & Express.js
- **Database**: MongoDB & Mongoose ODM
- **Authentication**: JSON Web Tokens (JWT) & bcryptjs (password encryption)
- **Uploads**: Multer
- **Security**: Helmet, express-rate-limit, CORS, cookie-parser

---

## Directory Structure

```
├── backend/
│   ├── src/
│   │   ├── config/          # Database configuration
│   │   ├── controllers/     # Route controller handlers
│   │   ├── middlewares/     # Auth, error, and multer upload filters
│   │   ├── models/          # Mongoose collections schemas
│   │   ├── routes/          # Express API route registrations
│   │   ├── services/        # Business logic services layer
│   │   ├── utils/           # JWT creation/verification utilities
│   │   ├── validators/      # express-validator filters
│   │   └── server.js        # Express main entrypoint
│   ├── package.json
│   └── .env
│
├── frontend/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── common/      # Navbar, Sidebar, Breadcrumb, Loader, ErrorBoundary
│   │   │   ├── layout/      # AuthLayout, DashboardLayout
│   │   │   ├── dashboard/   # StatsCards, RecentActivity, DashboardCharts
│   │   │   ├── project/     # ProjectCard, ProjectForm, ProjectStats
│   │   │   └── task/        # TaskCard, TaskBoard, TaskCalendar, TaskList, TaskTable, TaskForm
│   │   ├── pages/           # Login, Register, Dashboard, Projects, Details, Tasks, Profile, Settings, NotFound
│   │   ├── redux/           # Central Store and state Slices
│   │   ├── services/        # Axios configurations & API request methods
│   │   └── main.jsx         # React root renderer
│   ├── tailwind.config.js
│   ├── vite.config.js
│   └── package.json
│
└── docs/
    ├── db_seed.js           # Database initialization and sample data script
    ├── architecture_diagram.md
    ├── er_diagram.md
    ├── flow_diagram.md
    ├── api_documentation.md
    └── presentation.md      # PowerPoint slides outline text
```

---

## Key Features

1. **Authentication & Session Security**: Encrypted password matching via `bcryptjs`, protected endpoint routing via token validations, and role-based permissions (User/Admin).
2. **Interactive Kanban Boards**: HTML5 drag-and-drop support to transition tasks through workspace status columns.
3. **Task Calendar**: Month calendar grid plotting tasks onto cells by due dates.
4. **Interactive Charts**: Recharts status and priority allocations.
5. **Team Collaborations**: Add members to projects and assign tasks with comments.
6. **SaaS Grade Glassmorphism Design**: Fully responsive, mobile-first design with smooth animation transitions.
7. **CSV Data Exports**: Download tasks list as a spreadsheet file.
8. **Automated Notification Feeds**: Real-time task alerts.

---

## Environment Variables Configuration

Create a `.env` file in the `/backend` directory:
```properties
PORT=5000
MONGODB_URI=mongodb://localhost:27017/smart-task-portal
JWT_SECRET=production_quality_secret_key_123456_change_me
JWT_EXPIRE=7d
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

---

## Setup & Running Instructions

### Prerequisites
- Node.js (v18+)
- MongoDB running locally or on MongoDB Atlas

### Step 1: Install Dependencies
Open a terminal at the root of this workspace and run:
```bash
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### Step 2: Seed Database
Ensure your MongoDB server is active, navigate to the `docs` directory, and run the seeding script:
```bash
cd ../docs
node db_seed.js
```
This script populates your database with:
- **Admin**: `admin@smarttask.com` (password: `password123`)
- **Standard User**: `user@smarttask.com` (password: `password123`)
- Sample projects, tasks, comments, and notifications.

### Step 3: Run the Application
Start both the backend server and frontend development server in separate terminals:

**Terminal 1 (Backend API Server)**:
```bash
cd backend
npm start
```
*Backend active at: http://localhost:5000*

**Terminal 2 (Frontend Dev Server)**:
```bash
cd frontend
npm run dev
```
*React app active at: http://localhost:5173*
