# 🏢 Employee Management System

A full-stack Employee Management System built with **Angular 17**, **.NET 8 Web API**, and **SQL Server**.

---

## 📁 Project Structure

```
EmployeeManagement/
├── backend/
│   └── EmployeeManagement.API/
│       ├── Controllers/         # API Controllers
│       ├── Models/              # Entity Models
│       ├── DTOs/                # Data Transfer Objects
│       ├── Data/                # DbContext & EF Config
│       ├── Services/            # Business Logic
│       ├── Repositories/        # Data Access Layer
│       ├── Migrations/          # EF Core Migrations
│       ├── Program.cs           # App entry point & DI
│       ├── appsettings.json     # Configuration
│       └── EmployeeManagement.API.csproj
├── frontend/
│   └── employee-management/
│       ├── src/
│       │   ├── app/
│       │   │   ├── components/
│       │   │   │   ├── dashboard/        # Stats overview
│       │   │   │   ├── employee-list/    # Table with filters
│       │   │   │   ├── employee-form/    # Add / Edit form
│       │   │   │   ├── employee-detail/  # Profile view
│       │   │   │   ├── navbar/           # Navigation
│       │   │   │   └── confirm-dialog/   # Delete confirmation
│       │   │   ├── models/              # TypeScript interfaces
│       │   │   ├── services/            # Angular services
│       │   │   ├── app.routes.ts        # Lazy-loaded routes
│       │   │   └── app.config.ts        # App providers
│       │   ├── environments/            # Dev / Prod configs
│       │   └── styles.scss              # Global styles
│       ├── angular.json
│       └── package.json
└── database-setup.sql           # Manual DB setup script
```

---

## 🚀 Getting Started

### Prerequisites

| Tool | Version |
|------|---------|
| .NET SDK | 8.0+ |
| Node.js | 18+ |
| Angular CLI | 17+ |
| SQL Server | 2019+ / LocalDB |

---

### 🗄️ 1. Database Setup

**Option A — EF Core Auto-Migration (Recommended)**
The API auto-migrates on startup. Just update the connection string.

**Option B — Manual SQL Script**
```sql
-- Run database-setup.sql in SQL Server Management Studio or Azure Data Studio
```

**Update connection string** in `backend/EmployeeManagement.API/appsettings.json`:
```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Server=YOUR_SERVER;Database=EmployeeManagementDb;Trusted_Connection=True;TrustServerCertificate=True"
  }
}
```

For **LocalDB** (development):
```
Server=(localdb)\mssqllocaldb;Database=EmployeeManagementDb;Trusted_Connection=True;TrustServerCertificate=True
```

For **SQL Server Express**:
```
Server=.\SQLEXPRESS;Database=EmployeeManagementDb;Trusted_Connection=True;TrustServerCertificate=True
```

---

### ⚙️ 2. Run the .NET API

```bash
cd backend/EmployeeManagement.API

# Restore packages
dotnet restore

# Apply EF migrations (if not using auto-migrate)
dotnet ef database update

# Run the API
dotnet run
```

API will be available at:
- **HTTP**: `http://localhost:5001`
- **HTTPS**: `https://localhost:7001`
- **Swagger UI**: `https://localhost:7001` (root URL in development)

---

### 🅰️ 3. Run the Angular Frontend

```bash
cd frontend/employee-management

# Install dependencies
npm install

# Start development server
ng serve
```

App will be available at: **`http://localhost:4200`**

---

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/employees` | Get all employees (paginated + filterable) |
| `GET` | `/api/employees/{id}` | Get employee by ID |
| `POST` | `/api/employees` | Create new employee |
| `PUT` | `/api/employees/{id}` | Update employee |
| `DELETE` | `/api/employees/{id}` | Delete employee |
| `GET` | `/api/employees/departments` | Get all departments |
| `GET` | `/api/employees/departments/stats` | Get department statistics |
| `GET` | `/health` | Health check |

### Query Parameters for GET /api/employees
| Param | Type | Description |
|-------|------|-------------|
| `page` | int | Page number (default: 1) |
| `pageSize` | int | Items per page (default: 10) |
| `search` | string | Search by name, email, position |
| `department` | string | Filter by department |
| `isActive` | bool | Filter by active status |

---

## 🛠️ Tech Stack

### Backend (.NET 8)
- **ASP.NET Core 8** — REST API framework
- **Entity Framework Core 8** — ORM + Code-First migrations
- **SQL Server** — Database
- **AutoMapper** — Object-to-object mapping
- **Serilog** — Structured logging
- **Swagger / OpenAPI** — API documentation
- **Repository Pattern** — Data access abstraction
- **Service Layer** — Business logic separation

### Frontend (Angular 17)
- **Angular 17** — Standalone components + lazy loading
- **Angular Material 17** — UI component library
- **Reactive Forms** — Form handling with validation
- **RxJS** — Reactive programming
- **Angular Router** — Client-side routing

---

## 🏗️ Architecture

```
Angular Frontend
       │
       │ HTTP (JSON)
       ▼
.NET 8 Web API (Controllers)
       │
       ▼
  Service Layer
       │
       ▼
Repository Layer
       │
       ▼
  EF Core DbContext
       │
       ▼
   SQL Server DB
```

---

## 🔧 Configuration

### CORS
By default, the API allows requests from `http://localhost:4200` and `https://localhost:4200`.  
Update in `Program.cs`:
```csharp
policy.WithOrigins("https://your-angular-app.com")
```

### Environment (Angular)
Update `src/environments/environment.ts`:
```typescript
export const environment = {
  production: false,
  apiUrl: 'https://localhost:7001/api'
};
```

---

## 🧪 EF Core Commands

```bash
# Add new migration
dotnet ef migrations add MigrationName

# Update database
dotnet ef database update

# Remove last migration
dotnet ef migrations remove

# Drop database
dotnet ef database drop
```

---

## 📦 Deployment

### API — Publish to IIS / Azure App Service
```bash
dotnet publish -c Release -o ./publish
```

### Angular — Build for Production
```bash
ng build --configuration production
# Output: dist/employee-management/
```

---

## 📄 License
MIT License — feel free to use and modify for your projects.
