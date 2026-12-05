# Care.xyz — Backend API (`care-server`)

Express.js + MongoDB + Mongoose + Better Auth + Nodemailer backend for the **Care.xyz** caregiving platform.

## Tech Stack

- Node.js (ES Modules)
- Express.js
- MongoDB + Mongoose
- Better Auth (`better-auth/adapters/mongodb` + `better-auth/node`)
- Nodemailer (booking invoice emails)
- CORS + dotenv

## Setup & Installation

```bash
cd care-server
npm install
cp .env.example .env
```

Update `care-server/.env` with your MongoDB URI, Better Auth secret, Google OAuth credentials (optional for social login), and SMTP credentials (optional for invoice emails).

### Run Commands

- `npm run dev` — Start development server with `--watch`
- `npm start` — Start production server
- `npm run seed` — Seed/update initial services (`Baby Care`, `Elderly Care`, `Sick People Care`)

> Note: On startup, `src/server.js` also checks `Service.countDocuments()` and seeds initial services automatically if the collection is empty.

## Environment Variables

| Variable | Description | Default |
|---|---|---|
| `PORT` | Express server port | `5000` |
| `NODE_ENV` | `development` or `production` | `development` |
| `MONGODB_URI` | MongoDB connection string | `mongodb://127.0.0.1:27017/care_xyz` |
| `BETTER_AUTH_SECRET` | Random 32+ char secret for Better Auth | — |
| `BETTER_AUTH_URL` | Backend base URL for Better Auth | `http://localhost:5000` |
| `CLIENT_URL` | Frontend origin for CORS & trustedOrigins | `http://localhost:3000` |
| `GOOGLE_CLIENT_ID` | Google OAuth Client ID | — |
| `GOOGLE_CLIENT_SECRET` | Google OAuth Client Secret | — |
| `SMTP_HOST` | SMTP host for Nodemailer | — |
| `SMTP_PORT` | SMTP port | `587` |
| `SMTP_SECURE` | `true` for 465, `false` for 587 | `false` |
| `SMTP_USER` | SMTP username | — |
| `SMTP_PASS` | SMTP password / app password | — |
| `SMTP_FROM` | Sender header for invoice emails | `Care.xyz <no-reply@care.xyz>` |

## API Endpoints

### Health
- `GET /api/health` — Server status check

### Authentication (Better Auth)
- `ALL /api/auth/*` — Better Auth endpoints (`/api/auth/sign-up/email`, `/api/auth/sign-in/email`, `/api/auth/sign-in/social`, `/api/auth/sign-out`, `/api/auth/get-session`, etc.)

### Services (Public)
- `GET /api/services?search=&category=` — List/search/filter active services
- `GET /api/services/:id` — Get service details by slug or `_id`, plus related services

### Locations (Public)
- `GET /api/locations` — Full location hierarchy
- `GET /api/locations/divisions` — List divisions
- `GET /api/locations/districts?division=` — Districts by division
- `GET /api/locations/cities?division=&district=` — Cities by district
- `GET /api/locations/areas?division=&district=&city=` — Areas by city

### Bookings (Protected — requires Better Auth session cookie)
- `POST /api/bookings` — Create booking (computes `totalPrice` on server from DB service rates, prevents duplicate active bookings, sends invoice email)
- `GET /api/bookings?status=&search=` — List logged-in user's bookings
- `GET /api/bookings/:id` — Get booking details (owner only)
- `PATCH /api/bookings/:id/cancel` — Cancel `Pending` or `Confirmed` booking (owner only)

### Users (Protected — requires Better Auth session cookie)
- `GET /api/users/me` — Get current user profile
- `PATCH /api/users/me` — Update `fullName`, `nidNumber`, `contactNumber`, `photoURL`
