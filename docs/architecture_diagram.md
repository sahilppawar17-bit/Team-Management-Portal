# Architecture Diagram

This document details the multi-tiered architecture implemented in the Smart Task & Team Management Portal.

```mermaid
graph TD
    %% Frontend Layers
    subgraph Frontend [React Frontend Application]
        UI[React UI Components] --> Router[React Router DOM]
        UI --> Actions[Redux Thunk Services]
        Actions --> Store[Redux Store State]
        Actions --> API_Client[Axios API client]
    end

    %% Network boundary
    API_Client -- HTTP Requests --> Nginx[Express Router]

    %% Backend Layers
    subgraph Backend [Node/Express Backend API]
        Nginx --> Middlewares{Express Middlewares}
        Middlewares --> |Helmet, CORS, Rate Limit| Security[Security Filter]
        Middlewares --> |Bearer JWT validation| AuthCheck[Authentication filter]
        Middlewares --> |Multer files filter| Upload[File Uploads Handler]
        
        AuthCheck --> Routes[Express Route Controllers]
        Routes --> Validators[express-validator Checks]
        Validators --> Controller[Controllers Layer]
        Controller --> Service[Services Layer]
        Service --> DatabaseAccess[Mongoose ODM models]
    end

    %% Storage layer
    subgraph Database [Storage Engines]
        DatabaseAccess --> MongoDB[(MongoDB Instance)]
        Upload --> DiskStorage[Local storage /uploads]
    end
```

## Architectural Decoupling
1. **Presentation Layer**: React views are strictly decoupled from API configurations. Dynamic components read and write state using Redux Actions.
2. **Controller Layer**: Inspects express validation results and extracts payloads, separating HTTP status logic from service logic.
3. **Service Layer**: House the primary business logic. Responsible for database query compositions, transaction assertions, and notification trigger updates.
4. **Data Access Layer**: Mongoose schemas declare collection validators and constraints directly at the database connection layer.
