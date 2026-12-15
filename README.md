# FutureApp — React + Express + MongoDB Atlas Authentication System

A full-stack authentication web application built with **React (Vite)**, **Node.js**, **Express.js**, and **MongoDB Atlas (Mongoose)**, preserving the FutureApp dark navy and purple gradient design.

---

## Project Structure

```text
FutureApp/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── AlertBanner.jsx
│   │   │   ├── BrandHeader.jsx
│   │   │   ├── PasswordInput.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   ├── pages/
│   │   │   ├── DashboardPage.jsx
│   │   │   ├── LoginPage.jsx
│   │   │   └── SignUpPage.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── .env
└── backend/
    ├── config/
    │   └── db.js
    ├── controllers/
    │   └── authController.js
    ├── middleware/
    │   └── authMiddleware.js
    ├── models/
    │   └── User.js
    ├── routes/
    │   └── authRoutes.js
    ├── server.js
    ├── package.json
    ├── .env
    └── .env.example
```

---

## Prerequisites

- **Node.js** (v18+ recommended)
- **MongoDB Atlas** cluster and connection string

---

## Quick Start (Single Command)

From the `FutureApp/` root directory:

```bash
npm run install:all
npm run dev
```

This starts both the **Backend** (`http://localhost:5000`) and **Frontend** (`http://localhost:5173`) simultaneously using `concurrently`. Press `Ctrl+C` to stop both.

---

## 1. Backend Setup (`FutureApp/backend`)

1. Open `FutureApp/backend/.env` and set your MongoDB Atlas connection string and a strong `JWT_SECRET`:

   ```env
   MONGO_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/?retryWrites=true&w=majority
   PORT=5000
   NODE_ENV=development
   CLIENT_URL=http://localhost:5173
   JWT_SECRET=your_long_random_secret_string
   ```

   > The backend connects to the **`futureapp`** database and **`users`** collection automatically.

2. Install dependencies and start the server:

   ```bash
   cd FutureApp/backend
   npm install
   npm start
   ```

   The API will run at `http://localhost:5000`.

---

## 2. Frontend Setup (`FutureApp/frontend`)

1. Verify `FutureApp/frontend/.env`:

   ```env
   VITE_API_URL=http://localhost:5000/api
   ```

2. Install dependencies and start the Vite dev server:

   ```bash
   cd FutureApp/frontend
   npm install
   npm run dev
   ```

   The React app will run at `http://localhost:5173`.

---

## API Endpoints

| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/signup` | Register a new user (`username`, `password`, `confirmPassword`) | No |
| `POST` | `/api/auth/login` | Authenticate user and set HttpOnly JWT cookie | No |
| `POST` | `/api/auth/logout` | Clear authentication cookie | No |
| `GET` | `/api/auth/me` | Return the currently authenticated user | Yes (Cookie) |
| `GET` | `/api/health` | Health check | No |

---

## Security Highlights

- Passwords are salted and hashed with **bcrypt** (12 rounds) via Mongoose pre-save middleware.
- Authentication sessions use **HttpOnly**, **SameSite** JWT cookies (no credentials or tokens stored in `localStorage`).
- **Helmet**, strict **CORS** (`credentials: true`), and **express-rate-limit** protect auth endpoints.
- Protected dashboard routes verify the session with `GET /api/auth/me`.
