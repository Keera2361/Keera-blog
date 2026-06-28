# Keera Blog

A full-stack blog application with a React frontend and Express/MongoDB backend.

## Overview

This repository contains the complete Keera Blog website:

- `frontend/` — React app for public posts, authentication, and admin UI
- `backend/` — Node.js + Express API with JWT auth and MongoDB persistence

The app supports user registration, login, admin post management, category selection, and safe post rendering.

## Features

- Public post listing and detail pages
- User authentication (register/login)
- Admin dashboard for creating, editing, and deleting posts
- Category dropdowns for blog posts
- Image preview support during post creation
- Inline success/error messaging on auth pages
- Password reset and change-password support

## Tech Stack

- Frontend: React, React Router, Axios, Create React App
- Backend: Node.js, Express, MongoDB, Mongoose, JWT, bcryptjs

## Getting Started

### Backend

```bash
cd backend
npm install
```

Create a `.env` file with:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/blog
JWT_SECRET=your_jwt_secret
ADMIN_EMAIL=admin@keera.dev
ADMIN_PASSWORD=admin123
```

Then start the backend:

```bash
npm start
```

### Frontend

```bash
cd frontend
npm install
npm start
```

Open the app at `http://localhost:3000`.

## Environment

The frontend uses `REACT_APP_API_URL` when available and otherwise defaults to `http://localhost:5000`.

The backend expects MongoDB and JWT configuration values from `backend/.env`.

## Repository Structure

- `backend/`
  - `models/` — Mongoose schemas for User, Post, and Category
  - `routes/` — API endpoints for auth, posts, and categories
  - `middleware/` — auth middleware
  - `server.js` — Express app entry point

- `frontend/`
  - `src/pages/` — page components like Auth, PostList, AdminPanel, CreatePost
  - `src/components/` — shared UI components
  - `src/data/` — fallback sample data

## Notes

- Admin routes require a valid JWT stored in `localStorage`.
- The backend exposes API routes under `/api/auth`, `/api/posts`, and `/api/categories`.
- If the frontend cannot connect to the backend, verify the backend is running and `REACT_APP_API_URL` is correct.

## Additional Documentation

- See `backend/README.md` for backend-specific setup and API details.
- See `frontend/README.md` for frontend-specific setup and notes.


Author: Keera
