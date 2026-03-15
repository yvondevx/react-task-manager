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

You need a running MongoDB instance on `localhost:27017`. Here are a few ways to start one:

- **macOS (with Homebrew):** `brew services start mongodb-community`
- **Windows (as a service):** Open the Services app, find "MongoDB Server", and click "Start". Or run `net start MongoDB` from an administrator command prompt.
- **Linux (with systemd):** `sudo systemctl start mongod`

### Installation

1. Clone the repository
2. Install backend dependencies:
   ```
   cd server
   npm install
   cd ..
   ```
3. Install frontend dependencies:
   ```
   cd client
   npm install
   cd ..
   ```

### Environment Variables

Create a `.env` file in the `server` directory:

```
MONGO_URI=mongodb://localhost:27017/taskmanager
JWT_SECRET=your_jwt_secret
```

### Running the Application

1. (Optional) Seed a default user:

   ```
   cd server
   npm run seed
   cd ..
   ```

   Or, to reset the database and seed fresh:

   ```
   cd server
   npm run fresh-seed
   cd ..
   ```

   To rollback (remove the seed user):

   ```
   cd server
   npm run rollback
   cd ..
   ```

   This creates/removes a user:
   - Email: `yvon@dev.com`
   - Password: `1`

2. Start the application:

   ```bash
   # Make the script executable
   chmod +x start.sh
   ./start.sh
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
