# fullStackDev

# fullStackDev

# ShelfMate - Inventory Management System

## 1. Project Overview

**Purpose:**
A full stack application management system that allows control and accountability of stocks.

**Summary:**
A full stack application managements system that allow the user to create, edit, delete, get and other features to control stocks on warehouse. The system will use authentication and authorization from external services.

**Key Features:**

- User authentication and authorization via Firebase
- Dashboard displaying current stocks
- Create, edit, delete inventory items
- Manage warehouses, suppliers, and categories
- Low-stock alerts and notifications
- SQL database for consistent and secure data storage
- Reports generation using tools like Power BI
- Admin access to phpMyAdmin for direct database management

**Non-goals/Out of scope:**

- Create graph view on webpage, since has been connecting to Microsoft Power BI

---

## 2. System Architecture

**High-level overview:**
ShelfMate is a monolithic web application consisting of a Next.js frontend, a Node.js/Express backend, and a SQL database, all running in Docker containers. The frontend communicates with the backend via REST API routes to perform CRUD operations on inventory, warehouse, supplier, and category data. Authentication and authorization are handled through Firebase, ensuring secure access.

**Architecture Diagram:**

```
Frontend (Next.js) ↔ Backend (Node.js/Express) ↔ MySQL Database
All running in Docker Compose
```

**Components:**

- **Frontend**

  - **Tech stack:** Next.js, TypeScript, Tailwind CSS, Headless UI/Material UI, Zustand, TanStack Query
  - **Responsibilities:** UI rendering, routing, state management, communicating with backend APIs, user authentication

- **Backend**

  - **Tech stack:** Node.js, Express.js, TypeScript
  - **Responsibilities:** API endpoints for inventory, warehouse, supplier, and category; business logic; database interaction; authentication and authorization with Firebase

- **Data storage**

  - **Database:** SQL (MySQL)

- **APIs / Integration**

  - **Public API endpoints (summary):**

    - `/api/inventory` → CRUD inventory items
    - `/api/warehouse` → CRUD warehouses
    - `/api/supplier` → CRUD suppliers
    - `/api/category` → CRUD categories

  - **Third-party services:** Firebase Authentication

**Security/Privacy:**
Uses Firebase for authentication and authorization; role-based access control; secure storage of sensitive data in SQL database

**Deployment/Runtime:**

- **Hosting:** Docker Compose (monolithic stack)
- **Configuration method:** Environment variables (.env)

---

## 3. Installation Instructions

**Prerequisites:**

- Runtime: Node.js
- Package managers: npm/yarn
- Database/Services: MySQL, Docker, Docker Compose

**Clone and setup:**

```bash
git clone https://github.com/seveneleven337/fullStackDev
cd fullStackDev
```

**Environment variables:**

- **Location of backend env file:** `/backend/env`
- **Required variables:**

```env
MYSQL_DATABASE=database name
MYSQL_USER=username
MYSQL_PASSWORD=password
MYSQL_HOST=host (localhost/db)
MYSQL_PORT=port
MYSQL_ROOT_PASSWORD=root password
PORT=backend port
```

- **Location of frontend env file:** `/frontend/env`
- **Required variables:**

```env
NEXT_PUBLIC_FIREBASE_API_KEY=Firebase API key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=Firebase Auth domain
NEXT_PUBLIC_FIREBASE_PROJECT_ID=Firebase Project ID
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=Firebase Storage bucket
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=Firebase messaging sender ID
NEXT_PUBLIC_FIREBASE_APP_ID=Firebase App ID
```

**Setup:**

```bash
# Build for production
docker-compose up --build
```

---

## 4. User Manual / Walkthrough

**Intended users/audience:**
Warehouse managers, staff, admins

**Access instructions:**

- <span style="color:orange; "><strong><em>TODO</em></strong></span>
- Demo URL:
- Test credentials:

**Getting started (step-by-step):**

1. Login/Register via Firebase authentication
2. Create first inventory item
3. Add warehouses, suppliers, and categories
4. Edit or delete items as needed
5. Generate reports and check stock alerts

**Feature walkthrough:**

- **Dashboard:** View all current stock items in a table, with options to edit or delete
- **Inventory management:** Add new items or update existing ones, including name, SKU, quantity, description
- <span style="color:orange; "><strong><em>TODO</em></strong></span>
- **Warehouse management:** Add/edit/delete warehouses
- **Supplier management:** Add/edit/delete suppliers
- **Category management:** Add/edit/delete categories
- **Low-stock alerts:** Notifications when stock levels are low
