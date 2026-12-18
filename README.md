# CareBook

CareBook is a healthcare appointment booking platform that helps patients find doctors, choose available appointment times, and pay securely online. Doctors can manage their schedules and visit notes, while administrators can oversee users, appointments, doctor approvals, payments, and refunds.

## Features

- Browse doctors and view their profiles, specialties, and availability.
- Book in-person or video appointments.
- Pay for bookings through Paystack and view payment confirmations.
- Manage appointments, visit notes, and payments from a patient dashboard.
- Manage schedules, profiles, notes, and earnings from a doctor dashboard.
- Review doctors, users, appointments, payments, and revenue from an admin dashboard.
- Register and sign in, with role-specific dashboards and password reset flows.
- Receive appointment and account emails when SMTP is configured.

## Tech stack

- **Client:** React, Vite, React Router, and React Icons
- **Server:** Node.js, Express, and MongoDB with Mongoose
- **Payments:** Paystack
- **Authentication:** JSON Web Tokens

## Prerequisites

- Node.js and npm
- MongoDB, locally or through a hosted provider
- Paystack API credentials for payment features

## Getting started

Clone the repository, then install dependencies for the client and server:

```bash
cd clients
npm install
cd ../server
npm install
```

### Configure the server

Create `server/.env`:

```dotenv
PORT=8000
MONGODB_URI=mongodb://127.0.0.1:27017/carebook
JWT_SECRET=replace-with-a-long-random-secret
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
PAYSTACK_SECRET_KEY=your-paystack-secret-key
CLINIC_TIMEZONE=Africa/Lagos
```

`MONGODB_URI`, `JWT_SECRET`, `CLIENT_URL`, and `PAYSTACK_SECRET_KEY` should be set for a working local setup. Keep secret values private and do not commit `.env` files.

To send emails through an SMTP provider, also set:

```dotenv
SMTP_HOST=
SMTP_PORT=587
SMTP_USER=
SMTP_PASS=
EMAIL_FROM=
```

If SMTP is not configured, email contents (including password reset links) are printed to the server console during local development.

### Configure the client

Create `clients/.env`:

```dotenv
VITE_API_URL=http://localhost:8000
VITE_CLINIC_TIMEZONE=Africa/Lagos
```

`VITE_API_URL` points the client to the server. `VITE_CLINIC_TIMEZONE` is optional and defaults to `Africa/Lagos`.

### Run the application

Start the server in one terminal:

```bash
cd server
npm run dev
```

Start the client in another terminal:

```bash
cd clients
npm run dev
```

The client is available at `http://localhost:5173`; the API server defaults to `http://localhost:8000`.

## Useful commands

From `clients/`:

```bash
npm run build
npm run lint
npm run preview
```

From `server/`, `npm run dev` starts the API with Nodemon.

## Project structure

```text
clients/
  src/
    components/       Shared interface components
    context/          Authentication context
    pages/            Public pages and role dashboards
server/
  config/             Database connection
  controllers/        API request handlers
  middleware/         Authentication middleware
  models/              Mongoose models
  routes/              API routes
  services/            Payment and appointment services
```
