# PolyGhar FRONTEND (Next.js) — the site buyers see

This site has no products stored in it. Every page asks the Django backend
for products/settings the moment someone visits, so anything you change in
the admin panel appears here instantly — no redeploys.

## Run it locally

You need Node.js LTS (nodejs.org). The backend must be running first
(see the backend folder's README).

```
npm install
npm run dev
```

Open http://localhost:3000. By default it looks for the backend at
`http://127.0.0.1:8000`.

## Point it at your backend

One place: **`config/site.js`**

- `apiUrl` — where the Django backend lives
  (local: `http://127.0.0.1:8000`, deployed: `https://yourusername.pythonanywhere.com`)
- `siteUrl` — this site's own public URL (used in WhatsApp messages)

On Vercel you can instead set the `NEXT_PUBLIC_API_URL` environment
variable — it overrides `apiUrl` without touching code.

If the backend is unreachable, the site stays up and shows
"The catalog is taking a nap" instead of an error.

## Deploy

Push to GitHub → import on vercel.com → Deploy. Full wiring instructions
are in INTEGRATION.md.
