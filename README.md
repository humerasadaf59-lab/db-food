# BD FOOD POINT: restaurant website

Next.js 14 (App Router) + plain CSS. No UI libraries, no database. Works on Node 18.17+ with npm only.

## Run locally
```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start   # production check
```

## Deploy on Vercel
Vercel does not accept a .zip upload, so unzip first, then use one of these:
1. **Drag & drop / CLI:** `npm i -g vercel`, open the unzipped folder in a terminal, run `vercel`, then `vercel --prod`.
2. **GitHub (easiest long-term):** push the unzipped folder to a GitHub repo, then on vercel.com choose *Add New → Project → Import* the repo. Framework is auto-detected as Next.js. Click Deploy.

Optional: set `NEXT_PUBLIC_SITE_URL` in Vercel → Settings → Environment Variables to your real domain (used for SEO and share previews).

## Edit content
Everything lives in `data/site.js`: phone numbers, WhatsApp number, email, address, delivery threshold, menu items and prices, best-seller flags, QR codes.

- **Food photos:** put images in `public/images/` and add `image: "/images/burger.jpg"` to an item. Without one, an emoji is shown.
- **Logo:** `public/logo.png` and `app/icon.png` (cropped from the BD logo in your QR image). Replace both with your original logo file for best quality.
- **QR codes:** `public/images/qr-1.jpg`, `qr-2.jpg` (your originals, resized only). Set `showQr: false` to hide.

## How ordering works
Customers add items, set quantities, choose Pickup or Delivery, enter name/phone (and address for delivery) and tap **Send order on WhatsApp**. This opens WhatsApp with a ready message to 0339-8848074. The site never says an order is placed. It is placed only when the customer presses Send in WhatsApp. Delivery charges below Rs.750 are not set in the menu, so the message says they are confirmed by the restaurant.

## QR codes: please verify
Both QR codes decode to short links on `qr.nom.my` (`/8nupyu` and `/98nh3n`). Scan each one with your phone and confirm where it goes before going live.
