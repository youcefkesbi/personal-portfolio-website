# GTS Travel

Arabic RTL website for **GTS Travel / للسياحة والأسفار** (Hajj & Umrah, Algeria).

## Features

- Public feedback form (no login): clients pick a travel group and answer trip-quality questions.
- Admin panel: shared staff password (`ADMIN_PASSWORD`), nested view question → group → answers, and group management.

## Local development

```bash
npm install
env -u DATABASE_URL npm run dev
```

Without `DATABASE_URL`, the app uses in-memory PGlite and applies `migrations/*.sql` automatically.

Local admin password fallback when `ADMIN_PASSWORD` is unset: `gts-demo-admin`.

## Publish notes

- `cursor-app.json` requests Postgres (`DATABASE_URL` set by the host).
- Bind secret `ADMIN_PASSWORD` for staff login.
- Publish as a **public** app so pilgrims can open the form without Cursor accounts.
