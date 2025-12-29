# Backend Task

A full-stack note-taking application with role-based access control, built with Next.js and Express.js.

## Quick Start

### 1. Install Dependencies

```bash
npm run install:all
```

### 2. Setup Environment Variables

Create a `.env` file in the `backend` directory:

```bash
cd backend
cp .env.example .env
```

Add the following variables to `backend/.env`:

```env
# Database
MONGODB_URI=mongodb://localhost:27017/backend

# JWT Authentication
JWT_SECRET=your-super-secret-jwt-key
JWT_EXPIRES_IN=7d

# Server
PORT=5000

# Admin User (created automatically on first run)
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=admin123

# Redis (Optional - for caching)
REDIS_HOST=localhost
REDIS_PORT=6379
```

**Important**: 
- Change `JWT_SECRET` to a strong random string
- Update `ADMIN_EMAIL` and `ADMIN_PASSWORD` for your admin account
- If Redis is not running, the app will work without it (graceful degradation)

### 3. Start the Application

```bash
# Start both frontend and backend
npm run dev
```

This starts:
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **API Documentation**: http://localhost:5000/api-docs

To run separately:

```bash
# Frontend only
npm run dev:frontend

# Backend only
npm run dev:backend
```

## API Documentation

Interactive API documentation is available at:

**http://localhost:5000/api-docs**

This Swagger UI provides:
- Complete API endpoint documentation
- Try-it-out functionality to test endpoints
- Request/response schemas
- Authentication examples

## Project Structure

```
.
├── frontend/          # Next.js application
│   ├── app/          # Pages and routes
│   ├── components/   # UI components (shadcn/ui)
│   └── utils/       # API helper functions
├── backend/          # Express API server
│   ├── config/      # Database, Redis, Swagger config
│   ├── controllers/ # Request handlers
│   ├── middleware/  # Auth & rate limiting
│   ├── models/      # MongoDB schemas
│   ├── routes/      # API routes
│   └── utils/       # Helper functions
└── package.json     # Workspace configuration
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user (defaults to 'user' role)
- `POST /api/auth/login` - Login and get JWT token
- `POST /api/auth/logout` - Logout and blacklist token

### User Routes (Protected)
- `GET /api/users/profile` - Get your own profile
- `GET /api/users` - Get all users (admin only)

### Notes Routes (Protected)
- `GET /api/notes` - Get all your notes
- `POST /api/notes` - Create a new note
- `PUT /api/notes/:id` - Update a note
- `DELETE /api/notes/:id` - Delete a note

### Health Check
- `GET /api/health` - Server status

## Authentication

Protected routes require a JWT token in the Authorization header:

```
Authorization: Bearer <your-jwt-token>
```

The frontend automatically includes the token using the `apiRequest` helper.

## Role-Based Access Control

- **User**: Default role for all new registrations
- **Admin**: Can access admin-only endpoints (e.g., view all users)

The admin user is automatically created on first run using credentials from `.env`:
- `ADMIN_EMAIL` - Admin email address
- `ADMIN_PASSWORD` - Admin password

## Tech Stack

- **Frontend**: Next.js 16, React, Tailwind CSS, shadcn/ui
- **Backend**: Express.js, Node.js
- **Database**: MongoDB
- **Cache**: Redis (optional)
- **Authentication**: JWT tokens
- **Documentation**: Swagger/OpenAPI

## Security Features

- Password hashing with bcrypt
- JWT token authentication
- Token blacklisting on logout
- Rate limiting ( 60/min for general )
- Role-based access control
- Input validation

## Performance & Scalability

### Current Implementation

- **Caching**: Redis caches user profiles (1 hour TTL) to reduce database queries
- **Rate Limiting**: Redis-based rate limiting prevents abuse (60/min for general API)
- **Graceful Degradation**: Application works without Redis, falling back to direct database queries

### Scalability Considerations

- **Microservices**: Current monolithic structure can be split into separate services (auth, users, notes) for independent scaling
- **Load Balancing**: Docker Compose setup supports horizontal scaling with multiple backend instances behind a load balancer
- **Caching Strategy**: Redis caching layer reduces database load; can be extended to cache frequently accessed notes and API responses
- **Database Optimization**: MongoDB indexing on email and user IDs improves query performance as data grows

## Docker Setup (Optional)

```bash
cd backend
docker-compose up -d
```

This starts MongoDB and Redis containers. Update `MONGODB_URI` and `REDIS_HOST` in `.env` to use Docker services.
