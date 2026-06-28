# Keera Blog — Backend

This backend provides the API and data persistence for the Keera Blog application.

## Overview

The backend is built with Node.js, Express, and MongoDB. It supports:

- user authentication (register, login, token-based sessions)
- admin-only post management
- category CRUD operations
- password reset and change password flows
- MongoDB data storage via Mongoose models

## Features

- JWT authentication for secure API access
- protected admin routes for post and category management
- email-like password reset token generation
- category dropdown support for frontend post creation
- pre-seeded default admin user on first startup

## Tech Stack

- Node.js
- Express
- MongoDB / Mongoose
- JWT
- bcryptjs
- dotenv

## Getting Started

### Install dependencies

```bash
cd backend
npm install
```

### Run locally

```bash
npm start
```

The server runs on the port set in `.env` or defaults to `5000`.

### Local environment example

Create `backend/.env` with:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/blog
JWT_SECRET=your_jwt_secret
ADMIN_EMAIL=admin@keera.dev
ADMIN_PASSWORD=admin123
```

## API Endpoints

- `POST /api/auth/register` — register a new user
- `POST /api/auth/login` — log in and receive JWT
- `GET /api/auth/me` — get current authenticated user
- `POST /api/auth/forgot` — request password reset token
- `POST /api/auth/reset` — reset password with token
- `PUT /api/auth/change-password` — change current user password
- `GET /api/posts` — list posts
- `GET /api/posts/:id` — get one post
- `POST /api/posts` — create post (admin only)
- `PUT /api/posts/:id` — update post (admin only)
- `DELETE /api/posts/:id` — delete post (admin only)
- `GET /api/categories` — list categories
- `POST /api/categories` — create category (admin only)

## Notes

- The frontend expects JWT tokens in `Authorization: Bearer <token>` headers.
- For demo purposes, uploaded images are stored as data URLs when set from the frontend.

## Folder Structure

- `models/` — Mongoose schemas for `User`, `Post`, and `Category`
- `routes/` — API endpoint definitions
- `middleware/` — authentication and authorization middleware
- `server.js` — app entry point and MongoDB connection

## Admin User

On first run, the backend creates a default admin user if none exists. Use the `ADMIN_EMAIL` and `ADMIN_PASSWORD` values from `.env`.
