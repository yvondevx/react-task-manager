# Task Manager App

A full-stack task management application built with React, Node.js, and MongoDB.

## Features

- User authentication (register/login)
- JWT-based authorization
- Create, read, update, delete tasks
- Mark tasks as completed

## Tech Stack

- **Frontend:** React, Axios, React Router
- **Backend:** Node.js, Express, MongoDB, Mongoose
- **Authentication:** JWT, bcryptjs

## Setup

### Prerequisites

- Node.js
- MongoDB (running on localhost:27017)

### Installation

1. Clone the repository
2. Install backend dependencies:
   ```
   cd server
   npm install
   ```
3. Install frontend dependencies:
   ```
   cd ../client
   npm install
   ```

### Environment Variables

Create a `.env` file in the `server` directory:

```
MONGO_URI=mongodb://localhost:27017/taskmanager
JWT_SECRET=your_jwt_secret
```

### Running the Application

1. Start the backend server:
   ```
   cd server
   npm start
   ```
2. (Optional) Seed a default user:

   ```
   cd server
   npm run seed
   ```

   Or, to reset the database and seed fresh:

   ```
   npm run fresh-seed
   ```

   To rollback (remove the seed user):

   ```
   npm run rollback
   ```

   This creates/removes a user:
   - Email: `yvon@dev.com`
   - Password: `1`

3. Start the frontend:
   ```
   cd ../client
   npm start
   ```

The app will be available at `http://localhost:3000` for the frontend and `http://localhost:5000` for the backend.

## API Endpoints

### Auth

- POST `/api/auth/register` - Register a new user
- POST `/api/auth/login` - Login user

### Tasks

- GET `/api/tasks` - Get all tasks for authenticated user
- POST `/api/tasks` - Create a new task
- PUT `/api/tasks/:id` - Update a task
- DELETE `/api/tasks/:id` - Delete a task

All task endpoints require `x-auth-token` header with JWT token.
