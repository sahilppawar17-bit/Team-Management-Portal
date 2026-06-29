# API Documentation

This document lists the routes, headers, payload requirements, and output schemas for the Smart Task REST API.

---

## Global Headers
All protected requests must declare the authorization bearer token in headers:
```http
Authorization: Bearer <JWT_Token>
```

---

## 1. Authentication Endpoints

### Register Account
* **URL**: `/api/auth/register`
* **Method**: `POST`
* **Payload**:
```json
{
  "name": "Sahil Pawar",
  "email": "admin@smarttask.com",
  "password": "password123"
}
```
* **Response (201 Created)**:
```json
{
  "_id": "60d015093f18e950882e75e1",
  "name": "Sahil Pawar",
  "email": "admin@smarttask.com",
  "role": "user",
  "avatar": "",
  "token": "eyJhbGciOiJIUzI1NiIsIn..."
}
```

### Login Account
* **URL**: `/api/auth/login`
* **Method**: `POST`
* **Payload**:
```json
{
  "email": "admin@smarttask.com",
  "password": "password123"
}
```
* **Response (200 OK)**:
```json
{
  "_id": "60d015093f18e950882e75e1",
  "name": "Sahil Pawar",
  "email": "admin@smarttask.com",
  "role": "admin",
  "avatar": "",
  "token": "eyJhbGciOiJIUzI1NiIsIn..."
}
```

---

## 2. Profile & Statistics

### Fetch Profile details
* **URL**: `/api/auth/profile`
* **Method**: `GET`
* **Response (200 OK)**:
```json
{
  "_id": "60d015093f18e950882e75e1",
  "name": "Sahil Pawar",
  "email": "admin@smarttask.com",
  "role": "admin",
  "avatar": "/uploads/avatar-12345.png",
  "createdAt": "2026-06-29T07:37:03.000Z",
  "updatedAt": "2026-06-29T07:37:03.000Z"
}
```

### Update Profile Profile
* **URL**: `/api/auth/profile`
* **Method**: `PUT`
* **Content-Type**: `multipart/form-data`
* **Payload Fields**:
  - `name`: string (optional)
  - `email`: string (optional)
  - `avatar`: file binary (optional)
* **Response (200 OK)**:
```json
{
  "_id": "60d015093f18e950882e75e1",
  "name": "Sahil Pawar Modified",
  "email": "admin@smarttask.com",
  "role": "admin",
  "avatar": "/uploads/avatar-admin-6789.png"
}
```

### Fetch Profile statistics
* **URL**: `/api/auth/statistics`
* **Method**: `GET`
* **Response (200 OK)**:
```json
{
  "projectsCount": 3,
  "totalTasks": 12,
  "completedTasks": 8,
  "pendingTasks": 4,
  "overdueTasks": 1
}
```

---

## 3. Project Endpoints

### List Workspace Projects
* **URL**: `/api/projects`
* **Method**: `GET`
* **Query Parameters**:
  - `search`: string (optional)
  - `status`: `'active' | 'archived'` (optional)
  - `sort`: `'newest' | 'oldest' | 'alphabetical'` (optional)
  - `page`: number (default `1`)
  - `limit`: number (default `10`)
* **Response (200 OK)**:
```json
{
  "projects": [
    {
      "_id": "60d015093f18e950882e75f2",
      "name": "Smart Task & Team Portal",
      "description": "Build premium task management platform...",
      "owner": {
        "_id": "60d015093f18e950882e75e1",
        "name": "Sahil Pawar",
        "avatar": ""
      },
      "members": [],
      "status": "active",
      "dueDate": "2026-07-15T00:00:00.000Z",
      "progress": 66,
      "taskCount": 3,
      "membersCount": 0
    }
  ],
  "total": 1,
  "page": 1,
  "pages": 1
}
```

### Create Project
* **URL**: `/api/projects`
* **Method**: `POST`
* **Payload**:
```json
{
  "name": "Release Launchpad",
  "description": "Release milestones tracking catalog.",
  "dueDate": "2026-08-30T00:00:00.000Z",
  "members": ["60d015093f18e950882e75b4"]
}
```
* **Response (201 Created)**:
```json
{
  "_id": "60d015093f18e950882e75aa",
  "name": "Release Launchpad",
  "description": "Release milestones tracking catalog.",
  "owner": "60d015093f18e950882e75e1",
  "members": ["60d015093f18e950882e75b4"],
  "status": "active",
  "dueDate": "2026-08-30T00:00:00.000Z",
  "createdAt": "2026-06-29T07:46:22.000Z"
}
```

---

## 4. Task Endpoints

### List Tasks
* **URL**: `/api/tasks`
* **Method**: `GET`
* **Query Parameters**:
  - `project`: string (optional)
  - `status`: `'todo' | 'in-progress' | 'completed' | 'cancelled'` (optional)
  - `priority`: `'low' | 'medium' | 'high' | 'urgent'` (optional)
  - `search`: string (optional)
  - `sort`: `'newest' | 'oldest' | 'dueDate' | 'priority'` (optional)
* **Response (200 OK)**:
```json
{
  "tasks": [
    {
      "_id": "60d015093f18e950882e75cc",
      "title": "Configure database schemas",
      "description": "Establish schemas files...",
      "project": {
        "_id": "60d015093f18e950882e75f2",
        "name": "Smart Task & Team Portal"
      },
      "assignedTo": {
        "_id": "60d015093f18e950882e75e1",
        "name": "Sahil Pawar",
        "avatar": ""
      },
      "createdBy": "60d015093f18e950882e75e1",
      "status": "in-progress",
      "priority": "high",
      "dueDate": "2026-07-05T00:00:00.000Z",
      "attachments": []
    }
  ],
  "total": 1,
  "page": 1,
  "pages": 1
}
```

### Upload Task Attachment
* **URL**: `/api/tasks/:id/attachments`
* **Method**: `POST`
* **Content-Type**: `multipart/form-data`
* **Payload Fields**:
  - `file`: binary attachment file
* **Response (201 Created)**:
```json
{
  "_id": "60d015093f18e950882e75dd",
  "fileName": "requirements.pdf",
  "fileUrl": "/uploads/file-123456789.pdf",
  "uploadedAt": "2026-06-29T07:46:22.000Z"
}
```
