# Simple URL Shortener

A beginner-friendly URL shortener made with Next.js, TypeScript, Express and MongoDB.

## Requirements

- Node.js and npm
- MongoDB running on your computer (or a MongoDB connection URL)

## Install and run

Extract the ZIP file. Open the extracted `url-shortener-taskflow-style` folder in VS Code.

### 1. Start the backend

Open the first VS Code terminal:

```powershell
cd backend
copy .env.example .env
npm install
npm run dev
```

The backend runs at `http://localhost:5000`.

If you use MongoDB Atlas, edit `backend/.env` and replace `MONGO_URL` with your MongoDB connection URL.

### 2. Start the frontend

Open a second VS Code terminal from the project root:

```powershell
cd frontend
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## How it works

1. Register with your name, email and password.
2. Sign in to your account.
3. Paste a long URL on the dashboard.
4. The backend creates a short code and saves the link in MongoDB.
5. Copy and open the short link. The backend redirects to the original website and increases the click count.

## Main folders

- `frontend/app` - pages: `login`, `register`, `dashboard` (each folder has a `page.tsx`)
- `backend/controllers` - API routes
- `backend/services` - registration, login and URL operations
- `backend/database` - MongoDB connection and schemas
- `backend/server.ts` - starts the Express server

The default local MongoDB database is named `urlshortener`.
