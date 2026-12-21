# Burger Hut
A React/Vite restaurant website with a small local Node.js backend. The six original burgers, prices, descriptions, contact details and testimonials are preserved, with three additional demo menu items: Crispy Chicken Burger, Paneer Tikka Burger and Garden Veggie Burger. The basket is stored in the browser and is transferred to the backend only when the user explicitly saves a demo order.

## Run locally
With the project's existing dependencies available, run:

```sh
npm run build
npm start
```

Open http://127.0.0.1:4174/. For development, run `npm run server` in one terminal and `npm run dev` in another. Vite proxies /api to the local backend. The backend uses built-in Node.js modules.

## Local data
Orders, reservation requests and messages are validated and saved to `server/data/records.json` (ignored by Git). The server calculates order totals using the shared menu catalog. Set `BURGERHUT_DATA_FILE` to a separate path for testing and `PORT` to a different local port if needed. The server binds only to loopback.

Each successful save returns a reference. These are local demo records. Payment, delivery, restaurant notifications, table availability/confirmation and email delivery require separate real integrations.

## Verify
`npm test` runs the backend integration test with an isolated temporary data file and a temporary local port. It covers order totals and idempotency, invalid orders, reservation validation, messages and persisted records.

## Local admin dashboard
Open http://127.0.0.1:4174/admin directly or use the Admin dashboard footer link. The dashboard lists local orders, reservation requests, and contact messages, filters records by status, and saves status updates in the existing JSON store. The local dashboard has no login and is meant for trusted local use only. Customer submissions remain local demo records and admin updates do not trigger payment, delivery, confirmations or notifications.

Public sections use clean routes such as /menu, /about, /reservations, /testimonials, /gallery and /contact. The home page remains at /, and /cart and /admin are separate pages. Direct links, refreshes and old section hash links are supported.


The menu has dietary filters and item-level indicators. The Paneer Tikka and Garden Veggie demo recipes use egg-free dressings and are categorized as Veg. The original Cheese Overload and Mushroom Melt images depict meat-style patties, so both are categorized as Non-Veg alongside the other original meat-based burgers. Confirm the actual recipes before using these dietary labels for a real restaurant.
