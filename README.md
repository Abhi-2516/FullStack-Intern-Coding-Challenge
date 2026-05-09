# Full Stack Store Rating Web App

Production-style full stack app using:

- Backend: Express.js + Prisma + PostgreSQL
- Frontend: React + Vite + Tailwind CSS
- Auth: JWT + bcryptjs
- Validation: Zod + React Hook Form
- State: Context API

## 1) Project Structure

```txt
backend/
frontend/
```

## 2) Backend Setup

1. Open terminal in `backend`
2. Install dependencies:
   - `npm install`
3. Copy env:
   - `cp .env.example .env`
4. Update `.env` values.
5. Generate Prisma client:
   - `npm run prisma:generate`
6. Run migration:
   - `npm run prisma:migrate -- --name init`
7. Seed data:
   - `npm run prisma:seed`
8. Start backend:
   - `npm run dev`

Backend runs at `http://localhost:5000`.

## 3) Frontend Setup

1. Open terminal in `frontend`
2. Install dependencies:
   - `npm install`
3. Copy env:
   - `cp .env.example .env`
4. Start frontend:
   - `npm run dev`

Frontend runs at `http://localhost:5173`.

## 4) SQL/PostgreSQL Setup Instructions

1. Install PostgreSQL.
2. Create database:
   - `CREATE DATABASE store_rating;`
3. Use connection string format:
   - `postgresql://<user>:<password>@localhost:5432/store_rating?schema=public`
4. Put this in `backend/.env` as `DATABASE_URL`.
5. Run Prisma migration and seed commands (above).

## 5) Environment Variables

### Backend (`backend/.env`)

- `NODE_ENV`
- `PORT`
- `DATABASE_URL`
- `JWT_SECRET`
- `JWT_EXPIRES_IN`
- `CLIENT_URL`

### Frontend (`frontend/.env`)

- `VITE_API_URL`

## 6) Authentication Flow

1. User registers using `/api/auth/register` and can select role (`ADMIN`, `USER`, `STORE_OWNER`).
2. User logs in using `/api/auth/login`.
3. Backend returns access token + user payload.
4. Frontend stores token in `localStorage`.
5. Axios interceptor appends `Authorization: Bearer <token>`.
6. Protected/role routes are enforced both backend and frontend.

## 7) API Documentation

Base URL: `http://localhost:5000/api`

### Auth
- `POST /auth/register`
- `POST /auth/login`
  - Register body now supports: `name`, `email`, `password`, `address`, `role`

### User
- `GET /users` (ADMIN)
- `GET /users/:id` (ADMIN)
- `POST /users` (ADMIN add user/admin/store-owner)
- `PUT /users/update-password` (AUTH)

### Store
- `POST /stores` (ADMIN)
- `GET /stores` (AUTH, supports search/sort/pagination)
- `GET /stores/:id` (AUTH)

### Rating
- `POST /ratings` (USER)
- `PUT /ratings/:id` (USER own rating)

### Dashboards
- `GET /admin/dashboard` (ADMIN)
- `GET /store-owner/dashboard` (STORE_OWNER)

## 8) Seed Data

Added in `backend/prisma/seed.js`:

- 2 Admin users (password: `Admin@123`)
- 3 Store Owner users (password: `Owner@123`)
- 7 Normal users (password: `User@1234`)
- 6 stores across all owners
- 42 ratings distributed across users and stores for richer dashboard insights

## 9) Security Implemented

- Helmet
- CORS
- Rate limiting
- Input sanitization
- JWT verification middleware
- Role middleware
- Password hashing with bcryptjs

## 10) Frontend Pages

- Login
- Register
- Admin Dashboard
- User Dashboard
- Store Owner Dashboard
- Store Listing
- User Management
- Store Management
- Profile Page

## 11) Deployment Instructions

### Backend
- Set production env vars.
- Run:
  - `npm install`
  - `npm run prisma:generate`
  - `npm run prisma:migrate`
  - `npm start`

### Frontend
- Set `VITE_API_URL` to deployed backend URL.
- Run:
  - `npm install`
  - `npm run build`
- Deploy `dist/` to static hosting (Netlify/Vercel/S3+CloudFront).

## 12) Notes

- Sorting/filtering/pagination are included in listings.
- Reusable `DataTable` and `Modal` components are provided.
- Role-based navigation and route guards are implemented.
