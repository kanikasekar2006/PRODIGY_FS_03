# Local Store E-commerce Platform

A full-stack e-commerce application built with the MERN stack (MongoDB, Express, React, Node.js).

## Prerequisites
- Node.js installed
- MongoDB installed and running locally

## Project Structure
- `server/`: Backend API
- `client/`: Frontend React Application

## How to Run

You need to run the backend and frontend in separate terminals.

### 1. Start the Backend Server
```bash
cd server
npm install  # Install dependencies if not done
node seed.js # (Optional) Seed the database with products
npm run dev  # Start server with Nodemon
```
The server will start on [http://localhost:5000](http://localhost:5000).

### 2. Start the Frontend Client
Open a new terminal:
```bash
cd client
npm install  # Install dependencies if not done
npm run dev  # Start client
```
The application will be available at [http://localhost:5173](http://localhost:5173).

## Features
- Browse products with filtering and sorting
- Product details page
- Add to cart functionality
- Checkout order form
