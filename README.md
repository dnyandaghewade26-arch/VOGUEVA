
# VOGUEVA

### Fashion Boutique & Inventory Management System

**Timeless Fashion. Effortless Elegance.**

## Project Overview

VOGUEVA is a fashion boutique and inventory management system developed as part of the M.Tech Full Stack Development Laboratory.

The project provides a modern, elegant and responsive platform for displaying fashion products and managing inventory using full stack web technologies.

## Academic Details

- Student Name: Dnyanda Ghewade
- Course: M.Tech
- Institute: PCCOE, Pune
- Subject: Full Stack Development Laboratory

## Technologies Used

### Frontend

- React JS
- JavaScript
- HTML5
- CSS3
- Vite
- React Router

### Backend

- Node.js
- Express.js
- RESTful APIs
- CORS
- Express Validator
- Nodemon

### Database and Development Tools

- PostgreSQL
- Docker Desktop
- Docker Compose
- Node PostgreSQL (pg)
- Dotenv
- Postman
- Git and GitHub

## Experiment 1 - React Frontend UI

### Objective

To design and develop a responsive frontend application using React, reusable components, state management, event handling and client-side routing.

### Features Implemented

- Classic and elegant user interface
- Home, About, Collections and Contact pages
- Reusable React components
- Dynamic product cards
- Product search functionality
- Category-based filtering
- Product availability and stock display
- Conditional rendering
- Contact form validation
- Responsive desktop, tablet and mobile layouts
- Client-side navigation

## Experiment 2 - RESTful Backend API

### Objective

To develop RESTful APIs using Node.js and Express.js for managing fashion products and inventory.

### Features Implemented

- Express.js backend server
- RESTful API architecture
- Create, Read, Update and Delete operations
- Product input validation
- HTTP status codes
- Error handling
- Postman API testing
- React inventory management interface
- Frontend and backend communication

## Experiment 3 - Database Integration

### Objective

To integrate PostgreSQL with the backend application and implement persistent database storage, filtering, sorting and aggregation.

### Features Implemented

- PostgreSQL database using Docker
- Docker Compose configuration
- Product table and database schema
- Database constraints and indexes
- Sample product data insertion
- PostgreSQL connection using pg
- Environment variable configuration
- Database-based CRUD operations
- Parameterized SQL queries
- Product searching and filtering
- Price, name and stock-based sorting
- Inventory summary and aggregation
- Dynamic React Collections page
- Frontend inventory management
- Data persistence after backend restart
- Database schema and sample data scripts

## REST API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | / | API health check |
| GET | /api/products | Retrieve all products |
| GET | /api/products/:id | Retrieve a single product |
| POST | /api/products | Create a product |
| PUT | /api/products/:id | Update a product |
| DELETE | /api/products/:id | Delete a product |
| GET | /api/products?category=Dresses | Filter products |
| GET | /api/products?search=Blazer | Search products |
| GET | /api/products?sort=price_desc | Sort products |
| GET | /api/products/summary | Inventory summary |

## HTTP Status Codes

| Status Code | Description |
|---|---|
| 200 | Successful request |
| 201 | Product created successfully |
| 400 | Invalid request or validation error |
| 404 | Product or endpoint not found |
| 500 | Internal server error |

## Database Configuration

- Database: PostgreSQL
- Database Name: vogueva_inventory
- Table Name: products
- Database Port: 5432
- Backend Port: 3000
- Frontend Port: 5173

### Product Table

| Column | Data Type |
|---|---|
| id | SERIAL PRIMARY KEY |
| name | VARCHAR(150) |
| category | VARCHAR(50) |
| price | NUMERIC(10,2) |
| stock | INTEGER |
| image | VARCHAR(255) |
| created_at | TIMESTAMPTZ |

## Project Structure

    VOGUEVA/
    ├── backend/
    │   ├── db.js
    │   ├── server.js
    │   ├── schema.sql
    │   ├── seed.sql
    │   ├── .env.example
    │   ├── package.json
    │   └── package-lock.json
    ├── frontend/
    │   ├── public/
    │   ├── src/
    │   │   ├── components/
    │   │   ├── pages/
    │   │   ├── App.jsx
    │   │   └── App.css
    │   └── package.json
    ├── compose.yaml
    ├── .env.example
    ├── .gitignore
    └── README.md

## Installation and Execution

### 1. Clone the Repository

    git clone https://github.com/dnyandaghewade26-arch/VOGUEVA.git

    cd VOGUEVA

### 2. Configure Environment Variables

Create a root .env file using the root .env.example template.

Create a backend/.env file using backend/.env.example.

Set the same database password in both files.

Actual passwords must not be committed to GitHub.

### 3. Start PostgreSQL

Start Docker Desktop and run the following command from the project root:

    docker compose up -d

### 4. Initialize the Database

For a new database, run the following commands from the project root using PowerShell:

    Get-Content backend/schema.sql | docker exec -i mtech-postgres psql -U postgres -d vogueva_inventory -v ON_ERROR_STOP=1

    Get-Content backend/seed.sql | docker exec -i mtech-postgres psql -U postgres -d vogueva_inventory -v ON_ERROR_STOP=1

Run the seed script only once to avoid duplicate sample products.

### 5. Start the Backend

    cd backend
    npm install
    npm run dev

Backend URL:

    http://localhost:3000

### 6. Start the Frontend

Open a separate terminal from the project root:

    cd frontend
    npm install
    npm run dev

Frontend URL:

    http://localhost:5173

## Production Build

Run from the frontend directory:

    npm run build

## Code Quality Testing

Run from the frontend directory:

    npm run lint

## Experiment Roadmap

| Experiment | Description | Status |
|---|---|---|
| Experiment 1 | React Frontend UI | Implemented |
| Experiment 2 | RESTful Backend API | Implemented |
| Experiment 3 | Database Integration | Implemented |
| Experiment 4 | Authentication and Authorization | Upcoming |
| Experiment 5 | Full Stack Application Integration | Upcoming |

## Current Scope

VOGUEVA currently includes a responsive React frontend, Express.js RESTful backend and PostgreSQL database integration.

Products are dynamically retrieved from the database. Inventory operations support adding, viewing, updating and deleting products.

Authentication, authorization and final deployment will be implemented in subsequent experiments.

The contact form demonstrates frontend validation without sending actual emails.

## Purpose

This project is developed for academic and educational purposes.

## Experiment 4 - Authentication and Authorization

Implemented secure user authentication and role-based authorization
for the VOGUEVA Fashion Boutique & Inventory Management System.

### Features
- User Registration and Login
- Password Hashing using bcryptjs
- JWT Token Generation and Verification
- Admin and User Role Management
- Protected Product APIs
- Admin-only Product Management
- PostgreSQL Users Table

### Authentication Endpoints
- POST /api/auth/register
- POST /api/auth/login
- GET /api/auth/me

### API Testing
- 201 Created - Successful Registration
- 200 OK - Successful Login and Authorized Access
- 401 Unauthorized - Missing Authentication Token
- 403 Forbidden - Restricted User Access
- 201 Created - Admin Product Creation

### Technologies Used
- Node.js
- Express.js
- PostgreSQL
- Docker
- bcryptjs
- JSON Web Token (JWT)
- Postman

Frontend authentication integration is pending for Experiment 5.

## Experiment 5 - Full Stack Integration

Integrated React frontend, Express.js backend and
PostgreSQL database into a complete working module.

### Features
- Login and Registration
- JWT Token Storage and Verification
- Authentication Context
- Protected Routes
- Role-Based Navigation
- Admin Inventory Dashboard
- Dynamic Product Collections
- Product Add, Update and Delete
- Inventory Statistics
- Logout Functionality
- Responsive Premium User Interface

### Verified
- Successful Admin Login
- Invalid Login Error Handling
- Dynamic Database Product Display
- Successful Product Creation