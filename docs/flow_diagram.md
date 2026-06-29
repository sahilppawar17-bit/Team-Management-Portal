# System Flow Diagrams

This document tracks system flow sequences.

## 1. User Authentication Flow
```mermaid
sequenceDiagram
    autonumber
    actor User as Worker / Admin
    participant Client as React Client (Redux)
    participant Server as Express Server (JWT)
    participant Database as MongoDB Instance

    User->>Client: Enters credentials & submits
    Client->>Client: Zod schema local validation checks
    Client->>Server: HTTP POST /api/auth/login
    Server->>Server: express-validator checks
    Server->>Database: Query User record (select +password)
    Database-->>Server: User record details
    Server->>Server: bcrypt.compare password hash check
    alt Successful login
        Server->>Server: Sign JWT token
        Server-->>Client: 200 OK + User details + Token
        Client->>Client: Write User & Token to localStorage
        Client->>Client: Update Redux authState (isAuthenticated: true)
        Client->>User: Route redirect to Dashboard
    else Failed login
        Server-->>Client: 400 Bad Request (Invalid credentials)
        Client->>User: Trigger error toast notifications
    end
```

## 2. Project Task Drag & Drop Kanban Flow
```mermaid
sequenceDiagram
    autonumber
    actor User as Workspace Member
    participant Client as React Kanban Board
    participant Server as Express Task Controller
    participant Database as MongoDB Instance

    User->>Client: Drags task card and drops into "In Progress" column
    Client->>Client: Visual card reordering shift (Framer Motion)
    Client->>Server: HTTP PUT /api/tasks/:id (payload: { status: 'in-progress' })
    Server->>Server: Verify authorization bearer token
    Server->>Database: Find task & update status
    Database-->>Server: Task updated details
    Server-->>Client: 200 OK + Updated task details
    Client->>Client: Reload board stats and tasks arrays in Redux
```
