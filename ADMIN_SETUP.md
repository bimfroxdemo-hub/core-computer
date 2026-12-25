# Backend + Admin Panel (Node + MongoDB)

- Backend: `server/` (Express + MongoDB), API on port 4000
- Admin panel: `/admin/products`
- Photos upload: `server/uploads/`

## One-time setup
1. MongoDB ready karein — koi ek:
   - Local: MongoDB Community Server install karke start karein, ya
   - Cloud (free): MongoDB Atlas cluster banayein, `mongodb+srv://...` URI copy karein.
2. `server/.env.example` ko copy karke `server/.env` banayein aur bharein:
   MONGODB_URI, JWT_SECRET (32+ random chars), ADMIN_EMAIL, ADMIN_PASSWORD.
3. `npm run db:setup`  -> indexes aur admin login ban jayega.
   (Password badalna ho to `.env` mein badal kar yahi command dobara chalayein.)

## Run (dev) — do terminals
```
npm run server   # backend  -> http://localhost:4000
npm run dev      # website  -> http://localhost:5173
```

## Purane products daalna
`/admin/products` -> login -> **Import products** button (ek baar).

## Production
- `npm run build`; backend ko `npm run server` se (pm2 se) chalayein, `server/.env` mein
  `CORS_ORIGIN=https://yourdomain.com`.
- Frontend build ke time `VITE_API_URL=https://api.yourdomain.com` set karein
  (ya same domain par `/api` aur `/uploads` ko backend par proxy karein).
- `server/uploads/` folder ka backup rakhein (photos database mein nahi, disk par hain).

## Note on passwords in `server/.env`
Do not put `#` in `ADMIN_PASSWORD` (or any value): `.env` files treat `#` as the start of a
comment, so everything after it is silently dropped. Use letters and digits, or wrap the
value in double quotes. After changing the admin email/password in `.env`, run
`npm run db:setup` so the database is updated too.
