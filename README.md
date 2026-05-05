# Quoate

A full-stack quotes application built with **React**, **Tailwind CSS**, and **MongoDB**.

## Features

- 🔐 User authentication (register & login) with JWT
- 💬 Create and read inspiring quotes
- 👤 Each quote shows the author and the user who posted it
- 🎨 Clean, responsive UI built with Tailwind CSS v4

## Tech Stack

| Layer    | Technology                        |
|----------|-----------------------------------|
| Frontend | React 19 + Vite + Tailwind CSS v4 |
| Backend  | Node.js + Express 5               |
| Database | MongoDB + Mongoose                |
| Auth     | JWT + bcryptjs                    |

## Project Structure

```
quoate/
├── client/          # React frontend (Vite)
│   └── src/
│       ├── pages/   # AuthPage, QuotesPage
│       ├── context/ # AuthContext
│       ├── api.js   # Axios instance
│       └── App.jsx
└── server/          # Express backend
    ├── models/      # User, Quote (Mongoose)
    ├── routes/      # /api/auth, /api/quotes
    ├── middleware/  # JWT auth middleware
    └── index.js
```

## Getting Started

### Prerequisites
- Node.js ≥ 18
- MongoDB (local or Atlas)

### Backend Setup

```bash
cd server
cp .env.example .env    # fill in MONGO_URI and JWT_SECRET
npm install
npm run dev             # starts on port 5000
```

### Frontend Setup

```bash
cd client
npm install
npm run dev             # starts on port 5173
```

The Vite dev server proxies `/api` requests to `http://localhost:5000`.

### API Endpoints

| Method | Path                  | Auth | Description         |
|--------|-----------------------|------|---------------------|
| POST   | `/api/auth/register`  | No   | Register a new user |
| POST   | `/api/auth/login`     | No   | Login               |
| GET    | `/api/quotes`         | No   | Get all quotes      |
| POST   | `/api/quotes`         | Yes  | Create a new quote  |
