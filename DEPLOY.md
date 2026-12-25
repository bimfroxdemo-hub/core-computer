# Live deployment (VPS + MongoDB Atlas)

Database (Atlas) is already set up: admin user + 260 products are in it.
`server/.env` holds the secrets and is NOT in git — copy it to the server by hand.

## 1. Atlas
Network Access -> add the VPS public IP (instead of your home IP).

## 2. VPS (Ubuntu 22/24), as a normal user with sudo
```bash
sudo apt update && sudo apt install -y nginx git
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash - && sudo apt install -y nodejs
sudo npm i -g pm2

sudo mkdir -p /var/www && cd /var/www
sudo chown $USER /var/www
git clone <YOUR_REPO_URL> core-computer && cd core-computer
npm ci
```

## 3. server/.env on the VPS (create it with nano; never commit it)
Same values as your local file, with these changes:
```
CORS_ORIGIN=https://www.corecomputercctv.in
TRUST_PROXY=1
```
(Optionally remove ADMIN_EMAIL / ADMIN_PASSWORD after setup; they are only used by `npm run db:setup`.)

## 4. Build + start
```bash
npm run build                       # creates dist/
pm2 start deploy/ecosystem.config.cjs
pm2 save && pm2 startup             # run the command it prints
```
Check: `curl http://127.0.0.1:4000/api/products | head -c 200`

## 5. Nginx + HTTPS
```bash
sudo cp deploy/nginx.conf /etc/nginx/sites-available/core-computer
sudo nano /etc/nginx/sites-available/core-computer      # set corecomputercctv.in
sudo ln -s /etc/nginx/sites-available/core-computer /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
sudo certbot --nginx -d corecomputercctv.in -d www.corecomputercctv.in
```
Point the domain's DNS A record to the VPS IP first.

## 6. Updating later
```bash
cd /var/www/core-computer && git pull && npm ci && npm run build && pm2 restart core-api
```

## Backups
- Product photos live in `server/uploads/` (not in the database): back this folder up.
- Atlas free tier has no automatic backups.

## Before sharing the site
- SEO tags already use https://www.corecomputercctv.in. Submit https://www.corecomputercctv.in/sitemap.xml in Google Search Console.
- Log in at /admin/products with the admin email + the ADMIN_PASSWORD from server/.env.
