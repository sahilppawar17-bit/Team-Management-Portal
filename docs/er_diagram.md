# Entity-Relationship (ER) Diagram

This diagram displays the collections schemas and relationship associations within MongoDB.

```mermaid
erDiagram
    USERS {
        ObjectId id PK
        string name
        string email
        string password
        string role
        string avatar
        date createdAt
        date updatedAt
    }

    PROJECTS {
        ObjectId id PK
        string name
        string description
        ObjectId owner FK "ref USERS"
        array_ObjectId members FK "ref USERS"
        string status
        date dueDate
        date createdAt
        date updatedAt
    }

    TASKS {
        ObjectId id PK
        string title
        string description
        ObjectId project FK "ref PROJECTS"
        ObjectId assignedTo FK "ref USERS"
        ObjectId createdBy FK "ref USERS"
        string status
        string priority
        date dueDate
        array_object attachments
        date createdAt
        date updatedAt
    }

    COMMENTS {
        ObjectId id PK
        ObjectId task FK "ref TASKS"
        ObjectId user FK "ref USERS"
        string content
        date createdAt
        date updatedAt
    }

    NOTIFICATIONS {
        ObjectId id PK
        ObjectId recipient FK "ref USERS"
        ObjectId sender FK "ref USERS"
        ObjectId project FK "ref PROJECTS"
        ObjectId task FK "ref TASKS"
        string type
        string message
        boolean read
        date createdAt
        date updatedAt
    }

    %% Relationships declarations
    USERS ||--o{ PROJECTS : "owns"
    USERS ||--o{ PROJECTS : "collaborates in"
    PROJECTS ||--o{ TASKS : "contains"
    USERS ||--o{ TASKS : "is assigned to"
    USERS ||--o{ TASKS : "creates"
    TASKS ||--o{ COMMENTS : "receives"
    USERS ||--o{ COMMENTS : "writes"
    USERS ||--o{ NOTIFICATIONS : "receives alerts"
```

## Schema Relationships Summary
- **User to Project**: One-to-Many. A user owns many projects. A project can also contain many users in its members array (Many-to-Many collaborator link).
- **Project to Task**: One-to-Many. A project holds many tasks. Every task belongs to exactly one project.
- **Task to Comment**: One-to-Many. A task receives many user comments. A comment corresponds to exactly one task.
- **Notification Links**: Log alerts reference recipient, sender, project, and task.
