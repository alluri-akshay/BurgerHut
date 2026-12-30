<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="public/images/brand/burgerhut-logo-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="public/images/brand/burgerhut-logo-light.svg" />
  <img src="public/images/brand/burgerhut-logo-light.svg" alt="Burger Hut" width="320" />
</picture>

A modern burger restaurant website built with React, Vite, and a lightweight local Node.js backend.

[![Live Demo](https://img.shields.io/badge/Live_Demo-burgerhut--gamma.vercel.app-7C3AED?style=flat-square&logo=vercel&logoColor=white)](https://burgerhut-gamma.vercel.app/)
![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?style=flat-square&logo=vite&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-Local_API-339933?style=flat-square&logo=nodedotjs&logoColor=white)

</div>

## Live Demo

Visit the deployed frontend at **[burgerhut-gamma.vercel.app](https://burgerhut-gamma.vercel.app/)**.

## Features

- **Menu & Dietary Filters** — 9 burgers (Veg & Non-Veg) with prices, descriptions, and item-level dietary indicators.
- **Cart & Demo Orders** — Browser-saved basket (`localStorage`) with server-side price and total calculation on submit.
- **Reservations & Contact** — Validated booking requests and contact messages saved locally with a reference ID.
- **Clean Routing** — Direct URLs for `/`, `/menu`, `/about`, `/reservations`, `/testimonials`, `/gallery`, `/contact`, `/cart`, and `/admin`.
- **Local Admin Dashboard** — View, filter, and update statuses for orders, reservations, and messages at `/admin`.

## Run Locally

```bash
npm install
npm run build
npm start
```

Open **http://127.0.0.1:4174/**.

For development (run in two terminals):

```bash
npm run server   # Local API on http://127.0.0.1:4174
npm run dev      # Vite dev server with /api proxy
```

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start Vite dev server |
| `npm run build` | Build frontend to `dist/` |
| `npm start` | Start local server (`node server/index.js`) |
| `npm run lint` | Run ESLint |
| `npm test` | Run backend integration tests |

## Notes

- Records are saved locally in `server/data/records.json` (git-ignored). You can override the port and data path with `PORT` and `BURGERHUT_DATA_FILE`.
- The backend binds to `127.0.0.1` only. The `/admin` dashboard has **no login** and is meant for local use only.
- Orders, reservations, and messages are **local demo records** — payment, delivery, table confirmations, and email notifications are not integrated.
- Confirm actual recipes before using the Veg / Non-Veg labels for a real restaurant (Cheese Overload and Mushroom Melt are marked Non-Veg to match their images).
