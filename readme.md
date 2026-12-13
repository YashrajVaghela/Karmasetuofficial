# KarmaSetu

KarmaSetu connects people with local service providers: masons, plumbers, electricians, tutors and many more (50 services).
Customers find a provider, see them on a map, send a booking request and pay online after the provider accepts it.

**Live site:** https://karmasetu-henna.vercel.app
**Backend API:** https://karmasetu-backend.vercel.app

---

## Features

- **Two kinds of accounts:** customers (users) and service providers, each with a profile photo.
- **50 services:** added to the database automatically the first time the backend starts.
- **Maps (Leaflet + OpenStreetMap):**
  - Pick your location on a map when signing up.
  - See providers on a map.
  - Providers see their customers on a map.
- **Booking:** choose a date, time and number of hours.
  - The price is worked out on the server (hourly price × hours, or a fixed price).
- **Provider dashboard:** accept or reject booking requests.
- **Online payment (Razorpay):** "Pay Now" appears once a booking is accepted.
- **Safe login:**
  - Passwords are hashed with bcrypt.
  - Logins use JWT tokens.
  - Form data is checked with express-validator.

## Tech Stack

| Part      | Tools |
|-----------|-------|
| Frontend  | React 19, Vite, Tailwind CSS, React Router, Axios, React-Leaflet, React-Toastify |
| Backend   | Node.js, Express, Mongoose, JWT, bcrypt, Multer |
| Database  | MongoDB (Atlas or local) |
| Images    | Cloudinary |
| Payments  | Razorpay (test mode) |
| Hosting   | Vercel (frontend and backend as two projects) |

## Folder Structure

```
Bakcend/                 Express API (folder name is spelled this way)
  controller/            what each route does
  models/                Mongoose models + validators
  routes/                API routes
  Middleware/            login checks for users and providers
  data/conectToDb.js     MongoDB connection + adds the 50 services
  init/servicesData.js   the list of 50 services
  index.js               starts the app
frontend/
  src/pages/             each page of the site
  src/assets/commponents/ Navbar, MapView (Leaflet), etc.
  src/context/           logged-in user / provider data
  src/config.js          backend URL
```

## Run It on Your Computer

You need **Node.js 20 or newer** and either MongoDB on your computer or a MongoDB Atlas account.

### 1. Backend

```bash
cd Bakcend
npm install
cp .env.example .env      # then fill in your own values
npm start                 # runs on http://localhost:3000
```

Settings in `Bakcend/.env`:

| Name | What it is |
|------|------------|
| `MONGO_URL` | MongoDB address, e.g. `mongodb://127.0.0.1:27017/KarmaSetuV` |
| `JWT_SECRET` | any long random text |
| `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` | from your Cloudinary dashboard |
| `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET` | from Razorpay → Account & Settings → API Keys (use Test Mode) |

> Never commit `.env`. It is listed in `.gitignore`.

### 2. Frontend

```bash
cd frontend
npm install
npm run dev               # opens on http://localhost:5173
```

The frontend talks to `http://localhost:3000` by default.
To use another backend, create `frontend/.env` with:

```
VITE_API_URL=https://your-backend-url
```

## Demo Data

To fill the database with demo accounts, run `npm run seed` inside `Bakcend`.
It adds 50 providers (one for each service, in cities across Gujarat) and 3 customers.
Running it again replaces the old demo data instead of adding copies.

All demo accounts use the password `demo123`:

| Role     | Email |
|----------|-------|
| Customer | `demo@karmasetu-demo.com` |
| Provider | `ravi.1@karmasetu-demo.com` (Mason) |

## How to Use

1. **Sign up as a provider.**
   - Choose your service, Hourly or Fixed pricing, and a price.
   - Pick your location on the map.
2. **Sign up as a customer** in another browser or a private window.
3. As the customer, open **Services**, pick a provider and click **Book Now**.
   - Choose a date, time and hours, then send the request.
4. As the provider, open your profile and **Accept** the request.
5. As the customer, open your profile; **My Bookings** now shows **Pay Now**.
   - In test mode, use UPI ID `success@razorpay` or a Razorpay test card.

## API Overview

Routes marked 🔒 need the header `Authorization: Bearer <token>`.

**Users** (`/user`)
| Method | Path | What it does |
|--------|------|--------------|
| POST | `/user/register` | sign up (form-data, photo in `file`) |
| POST | `/user/login` | log in, returns a token |
| GET  | `/user/profile` 🔒 | your own profile |
| GET  | `/user/user-profile/:id` | a user's public profile |

**Service providers** (`/service`)
| Method | Path | What it does |
|--------|------|--------------|
| POST | `/service/register` | sign up as a provider (form-data, photo in `file`) |
| POST | `/service/login` | log in, returns a token |
| GET  | `/service/profile/:id` | a provider's profile |
| GET  | `/service/get-services` | all 50 services |
| GET  | `/service/get-service/:id` | one service with its providers |
| GET  | `/service/service-providers` | all providers |

**Bookings and notifications**
| Method | Path | What it does |
|--------|------|--------------|
| POST | `/booking/book-my-service` 🔒 | send a booking request (customer) |
| GET  | `/booking/my-bookings` 🔒 | your bookings (customer) |
| GET  | `/notify/notification/:id` 🔒 | booking requests for a provider |
| PUT  | `/notify/accept/:Bid` 🔒 | accept a request (provider) |
| PUT  | `/notify/reject/:Bid` 🔒 | reject a request (provider) |

**Payments** (`/api`)
| Method | Path | What it does |
|--------|------|--------------|
| POST | `/api/create-order` 🔒 | make a Razorpay order for an accepted booking |
| POST | `/api/verify-payment` 🔒 | check the payment and mark the booking as Paid |

## Deploy to Vercel

The backend and frontend are two separate Vercel projects.

```bash
npm i -g vercel
cd Bakcend  && vercel deploy --prod   # add the .env values in Vercel → Settings → Environment Variables
cd frontend && vercel deploy --prod   # set VITE_API_URL to the backend URL
```

- The backend runs on **Node 24** (set in `Bakcend/package.json`).
- In MongoDB Atlas → Network Access, allow `0.0.0.0/0` so Vercel can connect.
