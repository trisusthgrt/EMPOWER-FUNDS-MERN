# EmpowerFunds

MERN fundraising platform with a React client and an Express/MongoDB API.

## Structure

- `client` — React, Vite, TypeScript
- `server` — Express, Mongoose, Stripe

## Setup

1. Start MongoDB locally.
2. Copy environment files:

```bash
copy server\.env.example server\.env
copy client\.env.example client\.env
```

3. Install dependencies in each app:

```bash
cd server
npm install
cd ..\client
npm install
```

4. Start the apps in two terminals:

```bash
cd server
npm run dev
```

```bash
cd client
npm run dev
```

- Client: http://localhost:5173
- API: http://localhost:5000
- Health: http://localhost:5000/health

## Environment

Server (`server/.env`):

- `PORT`
- `DATABASE_URL`
- `JWT_SECRET`
- `STRIPE_SECRET_KEY`
- `CLIENT_ORIGIN`

Client (`client/.env`):

- `VITE_API_BASE_URL` (leave empty to use the Vite `/api` proxy)
- Firebase storage keys
- `VITE_STRIPE_PUBLISHABLE_KEY`

Stripe donations require matching Stripe test keys. Campaign browsing and admin tools work without them.
