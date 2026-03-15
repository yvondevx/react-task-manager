#!/bin/bash

echo "Starting Task Manager App..."

# Start the backend server in the background
echo "Starting backend server..."
cd server
npm start &
SERVER_PID=$!

# Start the frontend client in the background
echo "Starting frontend client..."
cd ../client
npm start &
CLIENT_PID=$!

echo "Both services are starting up."
echo "Backend: http://localhost:5000"
echo "Frontend: http://localhost:3000"
echo "Press Ctrl+C to stop both services."

# Wait for both processes
wait $SERVER_PID $CLIENT_PID