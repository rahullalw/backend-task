# Backend Task

A simple full-stack application built with Next.js for the frontend and Express.js for the backend API.

## Quick Start

First, install all dependencies:

```bash
npm run install:all
```

Then, set up your environment variables. Copy `backend/.env.example` to `backend/.env` and fill in your MongoDB connection string and JWT secret.

Finally, start the development servers:

```bash
npm run dev
```

This will start both the frontend (port 3000) and backend (port 5000) together.

If you prefer to run them separately:

```bash
# Frontend only
npm run dev:frontend

# Backend only
npm run dev:backend
```

## Tech Stack

- **Frontend**: Next.js 16
- **Backend**: Express.js
- **Database**: MongoDB
- **Authentication**: JWT tokens

## Project Structure

```
.
├── frontend/          # Next.js application
│   ├── app/          # Pages and routes
│   └── utils/        # API helper functions
├── backend/          # Express API server
│   ├── config/      # Database connection
│   ├── controllers/ # Request handlers
│   ├── middleware/  # Auth middleware
│   ├── models/      # MongoDB schemas
│   ├── routes/      # API routes
│   └── utils/       # Helper functions
└── package.json     # Workspace configuration
```

## Environment Variables

Create a `.env` file in the `backend` directory with the following variables:

- `MONGODB_URI` - Your MongoDB connection string (required)
- `JWT_SECRET` - A secret key for signing JWT tokens (required)
- `PORT` - Server port (optional, defaults to 5000)
- `JWT_EXPIRES_IN` - Token expiration time (optional, defaults to 7d)

See `backend/.env.example` for a template.

## API Endpoints

### Authentication
- `POST /api/auth/register` - Create a new user account
- `POST /api/auth/login` - Login and get a JWT token

### User Routes (Protected)
- `GET /api/users/profile` - Get your own profile
- `GET /api/users` - Get all users (admin only)

### Health Check
- `GET /api/health` - Check if the server is running

## Authentication

Protected routes require a JWT token in the Authorization header:

```
Authorization: Bearer <your-jwt-token>
```

The token is automatically included when using the `apiRequest` helper function in the frontend.

## Security Features

- Passwords are hashed using bcrypt with salt
- JWT tokens for stateless authentication
- Password field excluded from database queries by default
- Role-based access control for admin routes
- Input validation on authentication endpoints
