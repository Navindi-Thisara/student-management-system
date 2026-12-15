# Student Management System

A full-stack Student Management System built with **React.js, TypeScript, Node.js, Express.js, and MySQL**. This application provides a centralized platform to register, manage, search, update, and delete student records through a responsive user interface and RESTful APIs.

## Live Demo

🌐 **Frontend:** [Student Management System](https://student-management-system-three-neon.vercel.app/)

⚙️ **Backend API:** [Student Management REST API](https://student-management-api-eybk.onrender.com/)

💻 **GitHub Repository:** [student-management-system](https://github.com/Navindi-Thisara/student-management-system)

## Project Overview

The Student Management System is designed to simplify student information management through a full-stack web application.

The frontend communicates with the backend through RESTful APIs, while the backend handles business logic and database operations using MySQL.

## Technologies Used

### Frontend
- React.js
- TypeScript
- Vite
- CSS
- React Router DOM
- Lucide React
- libphonenumber-js

### Backend
- Node.js
- Express.js
- JavaScript
- RESTful APIs
- MySQL2

### Database
- MySQL
- TiDB Cloud

### Tools & Deployment
- Visual Studio Code
- Git & GitHub
- Postman
- Vercel (Frontend Hosting)
- Render (Backend Hosting)

## Features

- **Student Registration** – Register students with personal and academic information.
- **View Students** – Display registered student records.
- **Update Student Details** – Edit existing student information.
- **Delete Students** – Remove student records.
- **Search Students** – Search student records using relevant information.
- **Form Validation** – Validate required fields and student information.
- **Database Integration** – Store and retrieve student records using a MySQL-compatible database.
- **Responsive Interface** – User-friendly interface for different screen sizes.
- **Dashboard** – View student management statistics.
- **Light and Dark Mode** – Switch between interface themes.

## Application Architecture

The application follows a client-server architecture.

```text
           User
             |
             v
     React + TypeScript
          (Frontend)
             |
             | HTTP Requests
             | RESTful API
             v
       Node.js + Express
          (Backend)
             |
             | MySQL Queries
             v
        TiDB Cloud
        (MySQL DB)
```

## Project Structure

```text
student-management-system/
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── types/
│   │   ├── utils/
│   │   ├── App.tsx
│   │   ├── App.css
│   │   └── main.tsx
│   ├── public/
│   ├── index.html
│   ├── package.json
│   └── vercel.json
│
├── server/
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js
│   │   ├── controllers/
│   │   │   └── studentController.js
│   │   ├── models/
│   │   │   └── studentModel.js
│   │   ├── routes/
│   │   │   └── studentRoutes.js
│   │   └── server.js
│   ├── package.json
│   └── .env
│
├── .gitignore
└── README.md
```

## Database Structure

**Database Name:** `student_management`

**Table Name:** `students`

| Column | Data Type | Description |
|---|---|---|
| id | INT | Primary key, auto-increment |
| student_id | VARCHAR(50) | Unique student identifier |
| full_name | VARCHAR(150) | Student's full name |
| email | VARCHAR(150) | Student's email address |
| phone | VARCHAR(20) | Contact number |
| gender | ENUM | Male, Female, or Other |
| date_of_birth | DATE | Student's date of birth |
| course | VARCHAR(150) | Enrolled course |
| address | VARCHAR(255) | Student's address |
| created_at | TIMESTAMP | Registration timestamp |
| updated_at | TIMESTAMP | Last update timestamp |

## REST API Endpoints

Base URL:

```text
https://student-management-api-eybk.onrender.com/api
```

| Method | Endpoint | Description |
|---|---|---|
| POST | `/students` | Register a new student |
| GET | `/students` | Retrieve all students |
| GET | `/students/:id` | Retrieve a student by ID |
| PUT | `/students/:id` | Update student details |
| DELETE | `/students/:id` | Delete a student |
| GET | `/students?search=value` | Search students |

## Installation and Setup

### Prerequisites

- Node.js and npm
- MySQL database or TiDB Cloud account
- Git
- Visual Studio Code (recommended)

### 1. Clone the Repository

```bash
git clone https://github.com/Navindi-Thisara/student-management-system.git
```

Navigate to the project directory:

```bash
cd student-management-system
```

### 2. Set Up the Backend

Navigate to the server directory:

```bash
cd server
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the `server` directory:

```env
PORT=5000

DB_HOST=your_database_host
DB_USER=your_database_username
DB_PASSWORD=your_database_password
DB_NAME=student_management
DB_PORT=4000
DB_SSL=true
```

Replace the database placeholders with your own database connection details.

Start the backend server:

```bash
npm run dev
```

The backend will run at:

```text
http://localhost:5000
```

### 3. Set Up the Frontend

Open another terminal and navigate to the client directory:

```bash
cd client
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the `client` directory:

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

Start the frontend development server:

```bash
npm run dev
```

Open the local URL provided by Vite, usually:

```text
http://localhost:5173
```

## Testing

The REST API endpoints were tested using **Postman**.

The following operations were verified:

- Creating student records.
- Retrieving all student records.
- Retrieving individual student records.
- Updating existing student information.
- Deleting student records.
- Searching student records.

The deployed application can also be tested using the live demo link above.

## Deployment

The application is deployed using the following services:

| Component | Platform |
|---|---|
| Frontend | Vercel |
| Backend | Render |
| Database | TiDB Cloud |

The frontend connects to the deployed backend through the `VITE_API_BASE_URL` environment variable.

## Future Improvements

- User authentication and authorization.
- Role-based access control.
- Student profile management.
- Advanced filtering and sorting.
- Pagination for large student datasets.
- Student report generation.

## Learning Outcomes

Through this project, I gained practical experience in:

- Developing full-stack applications using React and Node.js.
- Building and integrating RESTful APIs.
- Connecting backend applications to a MySQL-compatible database.
- Implementing CRUD operations.
- Managing frontend and backend communication.
- Testing APIs using Postman.
- Deploying full-stack applications using cloud hosting platforms.

## Author

**Navindi Thisara**

Software Engineering Undergraduate

- GitHub: [Navindi-Thisara](https://github.com/Navindi-Thisara)
- LinkedIn: [Navindi Thisara](https://www.linkedin.com/in/navindi-thisara/)

---

⭐ If you find this project useful, consider giving the repository a star!

**Developed as part of the Codomax Full Stack Developer Internship – Week 4 Project.**