# InternTrack

InternTrack is a web app where students track their internship applications and read reviews about companies from other students.

**GitHub repository:** https://github.com/Yokatali/WebProgrammingProject

## Features

- Register, log in, log out and edit your profile
- Add, edit and delete internship applications (company, position, dates, status, link, notes)
- Five statuses: Planned, Applied, Interview, Offer, Rejected
- Search, filter by status and sort by deadline; change the status right from the list
- Dashboard with status counts, a bar chart and deadlines in the next 14 days
- Company list with search and sector/city filters
- Company reviews (1–5 stars, comment, paid or not) with an average rating; one review per user per company
- Students can suggest a new company; the admin approves it
- Admin panel to manage companies and reviews and see users

## Tech Stack

- **Frontend:** React, Vite, React Router, Recharts, plain CSS
- **Backend:** Node.js, Express, Mongoose, bcrypt, jsonwebtoken, cors, dotenv
- **Database:** MongoDB Atlas

## Project Structure

```
InternTrack/
├── server/          Express REST API
│   ├── config/      database connection
│   ├── middleware/  auth, admin check, error handling
│   ├── models/      User, Company, Application, Review
│   ├── routes/      auth, users, applications, companies, reviews, admin
│   └── seed.js      creates the admin user and sample companies
└── client/          React app
    └── src/
        ├── components/
        ├── context/  AuthContext
        ├── hooks/    useApi
        └── pages/
```

## Getting Started

You need Node.js and a MongoDB Atlas connection string.

```bash
git clone https://github.com/Yokatali/WebProgrammingProject.git
cd WebProgrammingProject
```

### 1. Server

```bash
cd server
npm install
cp .env.example .env      # then fill in the values
npm run seed              # admin user + sample companies
npm run dev
```

The API runs on `http://localhost:4000`.

| Variable | Description |
|---|---|
| `PORT` | API port (default 4000) |
| `CLIENT_URL` | React app URL allowed by CORS |
| `MONGODB_URI` | MongoDB Atlas connection string |
| `JWT_SECRET` | Secret key used to sign tokens |
| `JWT_EXPIRES_IN` | Token lifetime, e.g. `7d` |
| `ADMIN_EMAIL`, `ADMIN_PASSWORD` | Admin account created by `npm run seed` |

### 2. Client

```bash
cd client
npm install
npm run dev
```

The app runs on `http://localhost:5173`. Log in with the admin account from `.env` or register a new student account.

## API Overview

| Resource | Endpoints |
|---|---|
| Auth | `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me` |
| Users | `PUT /api/users/me` |
| Applications | `GET /api/applications`, `GET /api/applications/stats`, `GET /api/applications/:id`, `POST /api/applications`, `PUT /api/applications/:id`, `PATCH /api/applications/:id/status`, `DELETE /api/applications/:id` |
| Companies | `GET /api/companies`, `GET /api/companies/filters`, `GET /api/companies/:id`, `POST /api/companies`, `PUT /api/companies/:id`, `DELETE /api/companies/:id` |
| Reviews | `GET /api/reviews?company=:id`, `POST /api/reviews`, `PUT /api/reviews/:id`, `DELETE /api/reviews/:id` |
| Admin | `GET /api/admin/stats`, `GET /api/admin/users`, `GET /api/admin/companies`, `GET /api/admin/reviews` |

All routes except register and login need an `Authorization: Bearer <token>` header. Admin routes and company edit/delete need the admin role.
