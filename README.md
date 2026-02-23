# YAT Mongolia – Air Source Heat Pumps

Monorepo e-commerce lead generation site. **No online payments** — inquiry-only.

## Architecture

```
apps/
  api/       → Express.js + SQLite backend (port 4000)
  web/       → Next.js 14 React frontend (port 3000)
```

## Tech Stack

- **Frontend:** Next.js 14 (App Router), React 18
- **Backend:** Express.js, better-sqlite3
- **Auth:** express-session + bcryptjs
- **Monorepo:** npm workspaces + concurrently

## Quick Start

```bash
npm install        # installs all workspaces
npm run dev        # starts both API (4000) and Next.js (3000)
```

- Public site: http://localhost:3000
- Admin panel: http://localhost:3000/admin
- API: http://localhost:4000/api

## Default Admin

- **Username:** `admin`
- **Password:** `admin123`

Set via env vars `ADMIN_USERNAME` / `ADMIN_PASSWORD`.

## API Endpoints

### Public
| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/products` | List products |
| GET | `/api/products/:id` | Get single product |
| POST | `/api/inquiries` | Submit inquiry |

### Admin (session auth)
| Method | Path | Description |
|--------|------|-------------|
| POST | `/api/admin/login` | Login |
| POST | `/api/admin/logout` | Logout |
| GET | `/api/admin/me` | Check auth |
| GET | `/api/admin/products` | List all products |
| POST | `/api/admin/products` | Create product |
| PUT | `/api/admin/products/:id` | Update product |
| DELETE | `/api/admin/products/:id` | Delete product |
| GET | `/api/admin/inquiries` | List inquiries |
| PUT | `/api/admin/inquiries/:id` | Update inquiry status |

## Database

SQLite stored at `apps/api/data/app.db`. Auto-created on first run with seed data.

### Schema

- **admin_users** — id, username, password_hash, created_at
- **products** — id, name, heating_capacity_kw, power, heating_area_min/max, price_mnt, description, image_url, status, timestamps
- **inquiries** — id, product_id, product_name, name, phone, location, message, status, created_at

## Deployment

1. Build frontend: `npm run build` (from root)
2. Set env vars: `SESSION_SECRET`, `API_PORT`, `NEXT_PUBLIC_API_URL`
3. Run API: `npm run start:api`
4. Run web: `cd apps/web && npm start`
