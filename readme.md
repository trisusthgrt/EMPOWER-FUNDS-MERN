# EmpowerFunds

EmpowerFunds is a fundraising platform where people can discover campaigns, donate, and track their giving. Administrators create and manage campaigns, review donations, and monitor platform activity.

The project started as a tutorial MERN app. It was rebuilt into a production-style client/server layout so the same product can be run, secured, and extended without mixing UI code, API rules, and database access in one place.

## Motive

The goal is to give donors a simple way to support a cause, and give organizers a controlled admin area to run campaigns.

This rewrite focused on:

- keeping the original product flows: auth, campaigns, donations, reports
- separating the React app from the Express API
- moving secrets out of source code
- enforcing authorization on the server, not only in the UI
- validating payments before a donation is recorded
- making local startup repeatable with environment files and clear commands

## Features

### Donors

- Register and log in
- Browse active campaigns
- Open a campaign and donate with Stripe
- View personal donations, reports, and profile
- Change password

### Admins

- Create, edit, and delete campaigns
- Upload campaign photos and videos to Cloudinary, or to local API storage when Cloudinary is not configured
- View all users, donations, and reports
- Review donations for a single campaign

Public registration always creates a normal user. Admin access is stored on the user record as `isAdmin: true`.

## Why the project is structured this way

`client` and `server` are separate apps because they have different jobs, runtimes, and deploy targets.

- The client owns pages, routing, and browser state.
- The server owns authentication, authorization, validation, payments, and MongoDB.
- Each app has its own `package.json`, so dependencies stay with the code that uses them.
- Environment files keep MongoDB, JWT, Stripe, and Firebase keys out of git.

The API is layered so a route does not talk to MongoDB directly:

1. **routes** map HTTP paths
2. **controllers** read the request and send the response
3. **services** apply business rules
4. **models** define MongoDB collections

That split makes it easier to change a rule, such as “only admins can create campaigns,” without rewriting the page that calls the API.

## Tech stack

| Layer | Tools |
| --- | --- |
| Client | React 18, Vite, TypeScript, Ant Design, Tailwind CSS, Zustand, React Router |
| API | Node.js, Express, Mongoose |
| Database | MongoDB Atlas, or any MongoDB URL |
| Auth | JWT stored in a `token` cookie |
| Payments | Stripe PaymentIntents, with free local test checkout when Stripe keys are empty |
| Images | Cloudinary uploads, with local `server/uploads` fallback |

## Folder structure

```text
EMPOWER-FUNDS-MERN/
  readme.md
  .gitignore
  client/
    .env.example
    package.json
    vite.config.ts
    src/
      app/            router and route guards
      api/            Axios client and API modules
      config/         env, Firebase, Stripe
      components/
      layouts/
      pages/
      store/
      lib/
      types/
  server/
    .env.example
    package.json
    src/
      server.js       start the API
      app.js          Express app, middleware, routes
      config/
      middleware/
      validators/
      models/
      services/
      controllers/
      routes/
      utils/
```

## Prerequisites

- Node.js 18 or later
- npm
- A MongoDB database. This project currently expects a MongoDB Atlas URL.
- Optional: Stripe test keys for donations
- Campaign photos and videos upload to Cloudinary when Cloudinary keys are set

## Startup

Open PowerShell in `D:\EmpowerFund\EMPOWER-FUNDS-MERN`.

### 1. Create environment files

```powershell
Copy-Item server\.env.example server\.env
Copy-Item client\.env.example client\.env
```

Edit `server\.env` and `client\.env` with your values. Do not commit these files.

### 2. Set the MongoDB URL

In `server\.env`, set `DATABASE_URL` to your Atlas connection string and include the database name:

```env
DATABASE_URL=mongodb+srv://USERNAME:PASSWORD@cluster0.xxxxx.mongodb.net/empowerfund?retryWrites=true&w=majority
```

In Atlas:

1. Create a database user.
2. Allow your current IP address under Network Access.
3. Copy the Drivers connection string and add `/empowerfund` before the query string.

If the password contains `@`, `#`, `/`, or similar characters, URL-encode them.

### 3. Install dependencies

Install each app separately:

```powershell
cd server
npm install
cd ..\client
npm install
```

### 4. Start the API

In the first terminal:

```powershell
cd D:\EmpowerFund\EMPOWER-FUNDS-MERN\server
npm run dev
```

The API listens on [http://localhost:8002](http://localhost:8002).  
Health check: [http://localhost:8002/health](http://localhost:8002/health)

A successful start logs `Connected to MongoDB`.

### 5. Start the client

In a second terminal:

```powershell
cd D:\EmpowerFund\EMPOWER-FUNDS-MERN\client
npm run dev
```

Open [http://localhost:8001](http://localhost:8001).

The Vite dev server proxies `/api` to `http://localhost:8002`, so the browser can call the API without a separate client base URL.

## Useful commands

Server:

```powershell
cd server
npm run dev      # development with nodemon
npm start        # start without nodemon
```

Client:

```powershell
cd client
npm run dev      # Vite dev server
npm run build    # TypeScript check and production build
npm run preview  # preview the production build
npm run lint     # ESLint
```

## Environment variables

### Server (`server/.env`)

| Variable | Purpose |
| --- | --- |
| `PORT` | API port. Current default is `8002`. |
| `NODE_ENV` | `development` or `production`. |
| `DATABASE_URL` | MongoDB connection string. Required. |
| `JWT_SECRET` | Secret used to sign login tokens. Required. |
| `JWT_EXPIRES_IN` | Token lifetime, for example `24h`. |
| `STRIPE_SECRET_KEY` | Stripe secret key. Leave empty in local development to use free test checkout. |
| `CLIENT_ORIGIN` | Allowed browser origin. Current local value is `http://localhost:8001`. |
| `CLOUDINARY_CLOUD_NAME` | Cloudinary cloud name. Required for persistent deployed media. |
| `CLOUDINARY_API_KEY` | Cloudinary API key. Keep this on the server only. |
| `CLOUDINARY_API_SECRET` | Cloudinary API secret. Keep this on the server only. |

### Client (`client/.env`)

| Variable | Purpose |
| --- | --- |
| `VITE_API_BASE_URL` | Leave empty. Locally the Vite `/api` proxy is used. On Vercel the browser calls the same-origin `/api` routes. |
| `VITE_FIREBASE_*` | Optional leftover Firebase keys. Campaign media no longer uses Firebase Storage. |
| `VITE_STRIPE_PUBLISHABLE_KEY` | Stripe publishable key. Required only when the server has a Stripe secret key. |

## First admin user

Registration never creates an admin. After the first account exists:

1. Register from [http://localhost:8001/register](http://localhost:8001/register).
2. In MongoDB Atlas, open the `empowerfund` database and `users` collection.
3. Set that user’s `isAdmin` field to `true`.
4. Log out and log back in.

## Main pages

| Path | Who can open it |
| --- | --- |
| `/login`, `/register` | Guests |
| `/` | Logged-in users |
| `/campaign/:id` | Logged-in users |
| `/user/profile`, `/user/donations`, `/user/reports` | Logged-in users |
| `/admin/campaigns`, `/admin/donations`, `/admin/users`, `/admin/reports` | Admins |

## API overview

All product routes are under `/api`.

| Method | Path | Access |
| --- | --- | --- |
| `POST` | `/api/users/register` | Public |
| `POST` | `/api/users/login` | Public |
| `GET` | `/api/users/current-user` | Logged in |
| `POST` | `/api/users/change-password` | Logged in |
| `GET` | `/api/users/all-users` | Admin |
| `GET` | `/api/campaigns/get-all` | Logged in |
| `GET` | `/api/campaigns/get/:id` | Logged in |
| `POST` | `/api/campaigns/create` | Admin |
| `PUT` | `/api/campaigns/update/:id` | Admin |
| `DELETE` | `/api/campaigns/delete/:id` | Admin |
| `POST` | `/api/uploads` | Admin |
| `POST` | `/api/payments/create-payment-intent` | Logged in |
| `POST` | `/api/donations/create` | Logged in |
| `GET` | `/api/donations/get-donations-by-user/:id` | Self or admin |
| `GET` | `/api/donations/get-all` | Admin |
| `GET` | `/api/donations/get-donations-by-campaign/:id` | Admin |
| `GET` | `/api/reports/user-reports/:id` | Self or admin |
| `GET` | `/api/reports/admin-reports` | Admin |

Login returns `{ token, message }`. The client stores the token in a cookie named `token`.

## Donation flow

1. The donor enters an amount on the campaign page.
2. The API creates a Stripe PaymentIntent, or a free local test payment when Stripe keys are empty in development.
3. Stripe confirms the payment in the browser, or the donor confirms the local test checkout.
4. The API verifies the payment, records the donation, and increments the campaign total.

Local test checkout never charges a card. Production still requires Stripe keys.

## Troubleshooting

**`Cannot find package 'cookie-parser'`**  
Run `npm install` inside `server`. Each app installs its own packages.

**API exits with `Missing required environment variable`**  
Create `server/.env` from `.env.example` and set `DATABASE_URL` and `JWT_SECRET`.

**API cannot connect to MongoDB**  
Check the Atlas username, password, IP access list, and that the URL includes `/empowerfund`.

**Client opens but login fails**  
Confirm the API is running on port `8002` and the client is on port `8001`.

**Donate button fails**  
In local development, leave `STRIPE_SECRET_KEY` empty to use free test checkout, then restart the API. For real Stripe checkout, set matching keys in `server/.env` and `client/.env`, then restart both apps.

**Photo or video upload fails**  
Confirm the API is running, you are logged in as admin, images are 5MB or smaller, and videos are 50MB or smaller. With Cloudinary keys set, files are stored on Cloudinary. Without those keys, files are saved in `server/uploads`.
