# Keera Blog — Frontend

A React frontend for the Keera Blog application.

## Overview

This frontend powers the public blog experience and admin management UI:

- public post listing with categories
- post detail pages
- login and registration
- admin post creation, editing, and deletion
- category dropdown support for posts
- inline success and error notifications

## Features

- Login/register screens with inline alerts
- Admin panel for creating and editing posts
- Create post with image URL or file upload preview
- Category-aware post creation and editing
- Responsive blog layout

## Tech Stack

- React
- React Router
- Axios
- Create React App

## Setup

Install dependencies:

```bash
cd frontend
npm install
```

Run development server:

```bash
npm start
```

Open [http://localhost:3000](http://localhost:3000).

## Environment

The frontend uses `REACT_APP_API_URL` when available. If not set, it defaults to:

```text
http://localhost:5000
```

This should point to the backend server host.

## Available Scripts

- `npm start` — run development server
- `npm run build` — build production bundle
- `npm test` — run tests

## Notes

- The app expects the backend API under `/api/auth`, `/api/posts`, and `/api/categories`.
- Admin access relies on JWT stored in `localStorage`.
- `Auth.js` displays inline page alerts instead of browser `alert()` messages.
- `PostDetail.js` safely renders missing or invalid publish dates.

## Folder Structure

- `src/pages/` — page views like `Auth`, `PostList`, `AdminPanel`, `CreatePost`
- `src/components/` — shared UI components like `Header` and `Footer`
- `src/data/` — fallback sample data for categories and posts

## Troubleshooting

If the frontend cannot reach the backend, verify that:

1. the backend server is running on port `5000`
2. `REACT_APP_API_URL` is set correctly in `.env`
3. the backend route prefixes match `/api/*`
