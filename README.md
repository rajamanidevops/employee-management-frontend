# Employee Management System – Frontend

This repository contains the **frontend application** for the Employee Management System, built using **Angular** and integrated with **Keycloak authentication**.  
It provides a modern, role-based UI for Admins, Managers, and Employees.

---

## 🚀 Tech Stack

- Angular (Standalone Components)
- TypeScript
- HTML5 / CSS3
- Angular Material
- RxJS
- Keycloak (Authentication & Authorization)
- REST API Integration

---

## 🔐 Authentication & Authorization (Keycloak)

The frontend uses **Keycloak** for secure login and role-based access.

### Keycloak Setup
- **Keycloak URL:** `http://localhost:8080`
- **Realm:** `employee-realm`
- **Client:** `employee-frontend`
- **Authentication:** OAuth2 / OpenID Connect
- **Token Type:** JWT

### Roles Supported
- ADMIN
- MANAGER
- EMPLOYEE

### Security Features
- Centralized login via Keycloak
- JWT token handling
- Route protection using role-based guards
- Secure API communication with backend

---

## 🎯 Application Features

### 👤 Employee Module
- View personal profile
- Update personal details
- View attendance & leave status

### 🧑‍💼 Manager Module
- View team members
- Approve or reject attendance
- Approve or reject leave requests
- Team dashboard view

### 🧑‍💻 Admin Module
- Employee management (CRUD)
- Department management
- Role assignment
- Attendance overrides
- Admin dashboard with statistics

### 🕒 Attendance & Leave
- Daily attendance tracking
- Leave application & approval
- Attendance calendar view
- Status indicators (Present / Absent / Leave)

### 📊 Dashboard
- Role-based dashboards
- Summary cards
- Charts and statistics

---

## 📁 Project Structure

```text
src/
├── app/
│   ├── auth/
│   ├── core/
│   ├── services/
│   ├── guards/
│   ├── admin/
│   ├── manager/
│   ├── employee/
│   ├── shared/
│   └── app.component.ts
├── assets/
├── environments/
│   ├── environment.ts
│   └── environment.prod.ts
└── main.ts

---

⚙️ Environment Configuration

Update src/environments/environment.ts:

export const environment = {
  production: false,
  apiBaseUrl: 'http://localhost:8081',
  keycloak: {
    url: 'http://localhost:8080',
    realm: 'employee-realm',
    clientId: 'employee-frontend'
  }
};

---
▶️ How to Run the Frontend
*Prerequisites
-Node.js (v18+ recommended)
-Angular CLI
-Keycloak running on port 8080
-Backend running on port 8081

---
*Install Dependencies
-npm install

---

Run Application
-ng serve
---

Application URL
 http://localhost:4200

---

🔗 Backend Integration

-All API calls are routed to the backend using:

http://localhost:8081

*Each request includes a JWT token:

Authorization: Bearer <access_token>
---

🛡 Route Guards
*AuthGuard – Ensures user is authenticated
*RoleGuard – Restricts access based on roles
*Lazy-loaded modules for performance
---

🧪 Testing
-Manual testing via browser
-API validation through backend
-Keycloak role testing via user assignments
