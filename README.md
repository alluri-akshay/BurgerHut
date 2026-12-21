<div align="center">

# Burger Hut

**A modern React & Vite restaurant web app with a lightweight, zero-dependency local Node.js backend.**

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-Built--in_HTTP-339933?logo=node.js&logoColor=white)
![Local Demo](https://img.shields.io/badge/Mode-Local_Demo-orange)

</div>

---

## Overview

Burger Hut lets visitors browse a curated burger menu with dietary filters, manage a browser-persisted basket, save demo orders, submit table reservation requests, and send contact messages. All submissions are validated and persisted locally by a small Node.js server built solely with native Node modules — and can be managed from a built-in local admin dashboard.

---

## Features

- **Interactive Menu & Dietary Filters** — Nine burgers across Veg and Non-Veg categories with item-level dietary indicators (`DietIndicator`).
- **Browser-Backed Cart & Demo Orders** — Cart state lives in the browser and is sent to the backend only when the user explicitly saves a demo order. Totals are recalculated server-side from the shared menu catalog.
- **Table Reservations & Contact Forms** — Server-validated booking requests (valid future date/time, guest count `1–99`) and contact inquiries, each returning a reference ID.
- **Clean Client-Side Routing** — Direct URLs for every section (`/menu`, `/about`, `/reservations`, `/testimonials`, `/gallery`, `/contact`), dedicated `/cart` and `/admin` pages, refresh support, and legacy hash-link compatibility.
- **Local Admin Dashboard** — View, filter, and update statuses for orders, reservation requests, and contact messages directly at `/admin`.
- **Idempotent Local Persistence** — Duplicate submissions with the same `requestId` and matching payload return the original record instead of duplicating entries; writes are atomic via temporary file replacement.
- **Loopback-Only Safety** — The server binds exclusively to `127.0.0.1` and enforces same-origin checks for API requests.

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| **Frontend** | React 19, React Router 7, Tailwind CSS 3 |
| **Animations & UI** | Framer Motion, React Hot Toast, React Icons, React Simple Typewriter |
| **Build Tool** | Vite 6 |
| **Backend** | Node.js built-in modules (`node:http`, `node:fs`, `node:crypto`) |
| **Storage** | Local JSON file (`server/data/records.json`, git-ignored) |
| **Testing** | Node.js built-in test runner (`node --test`) |

---

## Menu Catalog

The six original burgers, prices, descriptions, testimonials, and contact details are preserved alongside three demo additions (**Crispy Chicken Burger**, **Paneer Tikka Burger**, and **Garden Veggie Burger**).

| # | Burger | Diet | Price (INR) | Description |
| --- | --- | --- | ---: | --- |
| 1 | Classic Cheeseburger | Non-Veg | ₹100 | Juicy beef patty, melted cheese, fresh lettuce, and tomatoes. |
| 2 | BBQ Bacon Burger | Non-Veg | ₹90 | Grilled to perfection with smoky BBQ sauce and crispy bacon. |
| 3 | Spicy Jalapeño Burger | Non-Veg | ₹120 | Kick it up a notch with jalapeños and chipotle mayo. |
| 4 | Double Beef Supreme | Non-Veg | ₹150 | Double the beef, double the satisfaction. |
| 5 | Cheese Overload | Non-Veg | ₹80 | Triple cheese layer with crispy bun. |
| 6 | Mushroom Melt | Non-Veg | ₹60 | Sautéed mushrooms with melted swiss cheese. |
| 7 | Crispy Chicken Burger | Non-Veg | ₹110 | Golden breaded chicken, crunchy pickles, lettuce, and creamy mayo. |
| 8 | Paneer Tikka Burger | Veg | ₹130 | Spiced grilled paneer, red onion, crisp lettuce, and eggless mint mayo. |
| 9 | Garden Veggie Burger | Veg | ₹90 | Chickpea and vegetable patty, fresh tomato, lettuce, and egg-free herb dressing. |

> **Note on dietary labels:** The Paneer Tikka and Garden Veggie demo recipes use egg-free dressings and are marked **Veg**. The original Cheese Overload and Mushroom Melt images depict meat-style patties, so both are categorized as **Non-Veg**. Always confirm actual recipes before using these labels for a real restaurant.

---

## Getting Started

### Prerequisites

- **Node.js** (with built-in `node:test` and ESM support)
- Project dependencies installed (`npm install`)

### Run Locally (Production Build)

```bash
npm run build
npm start
```

Then open **http://127.0.0.1:4174/**.

### Run in Development Mode

Start the backend API and the Vite dev server in two separate terminals:

```bash
# Terminal 1 — Local API server (127.0.0.1:4174)
npm run server

# Terminal 2 — Vite dev server (proxies /api to 127.0.0.1:4174)
npm run dev
```

---

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the Vite development server with `/api` proxied to `http://127.0.0.1:4174`. |
| `npm run build` | Builds the production frontend into `dist/`. |
| `npm start` | Runs `node server/index.js` to serve `dist/`, `public/images/`, and `/api/*`. |
| `npm run server` | Alias for starting the local Node.js backend (`node server/index.js`). |
| `npm run preview` | Runs `node server/index.js` to preview the built app locally. |
| `npm run lint` | Runs ESLint across the repository. |
| `npm test` | Runs backend integration tests (`node --test server/server.test.js`). |

---

## Routes & API

### Frontend Routes

| Path | Description |
| --- | --- |
| `/` (and `/home`) | Home page |
| `/menu`, `/about`, `/reservations`, `/testimonials`, `/gallery`, `/contact` | Clean direct routes to each section |
| `/cart` | Shopping basket & demo order submission |
| `/admin` | Local admin dashboard (`/admin/login` redirects here) |

### Backend API

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/health` | Health check returning `{ "local": true }` |
| `POST` | `/api/orders` | Validates and saves a demo order; computes unit prices & INR total server-side |
| `POST` | `/api/reservations` | Validates and saves a future table reservation request |
| `POST` | `/api/messages` | Validates and saves a contact message |
| `GET` | `/api/admin` | Lists saved orders, reservations, and messages (newest first, `requestId` omitted) |
| `PATCH` | `/api/admin/:collection/:id` | Updates `adminStatus` for an order, reservation, or message |

---

## Admin Dashboard

Visit **http://127.0.0.1:4174/admin** (or use the **Admin dashboard** link in the footer) to view and update local records:

| Collection | Workflow States | Initial State |
| --- | --- | --- |
| **Orders** | `new` → `preparing` → `completed` / `cancelled` | `new` |
| **Reservations** | `pending` → `reviewed` → `closed` / `cancelled` | `pending` |
| **Contact messages** | `unread` → `read` → `archived` | `unread` |

> **Local use only:** The admin dashboard has **no authentication** and is intended strictly for trusted local use.

---

## Configuration & Local Data

All records are stored in `server/data/records.json` (ignored by Git). You can override defaults with environment variables:

| Variable | Default | Purpose |
| --- | --- | --- |
| `PORT` | `4174` | Local port on `127.0.0.1` |
| `BURGERHUT_DATA_FILE` | `server/data/records.json` | Custom path for the JSON record store |
| `BURGERHUT_STATIC_DIR` | `dist` | Directory served for built frontend assets |

---

## Testing

Run the integration suite with:

```bash
npm test
```

The test spawns the server against an isolated temporary port and data file, verifying:
- Server-side order total calculation and `requestId` idempotency
- Expanded menu items (Crispy Chicken, Paneer Tikka, Garden Veggie)
- Validation errors for invalid orders, past/invalid reservation dates, guest counts, emails, and blank messages
- Record persistence with `status: "local_demo"`
- Admin listing (without exposing `requestId`), status updates, invalid status/unknown record handling, and cross-origin rejection

---

## Project Structure

```text
Burger-Hut/
├── public/images/         # Menu, hero, gallery, customer, and branding assets
├── server/
│   ├── index.js           # Zero-dependency local HTTP & API server
│   └── server.test.js     # Backend integration tests
├── src/
│   ├── components/        # Header, Footer, Hero, Menu, MenuCard, DietIndicator, etc.
│   ├── context/           # CartContext (browser-backed basket state)
│   ├── data/              # Shared menu catalog, routes, admin states, and API helpers
│   ├── pages/             # Home, CartPage, AdminPage
│   ├── App.jsx            # Route definitions
│   └── index.css          # Styling and design tokens
├── index.html
├── package.json
├── tailwind.config.js
└── vite.config.js
```

---

## Demo Scope & Limitations

Every saved order, reservation, and contact message returns a local reference ID with `status: "local_demo"`. **Payment processing, delivery tracking, real table availability/confirmations, restaurant notifications, and email delivery are not included** and require separate production integrations.
