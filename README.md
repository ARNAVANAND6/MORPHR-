# MORPHR: 3D printed goods store (draft)

A Next.js storefront for selling 3D printed models in India, with **Razorpay** payments and **Shiprocket** shipping.

> Status: **draft**. Core buy flow works end to end with test keys. See "Before going live" below.

## Features

- Catalog: 43 printed card kits (`src/lib/kits.ts`, priced from filament weight and print time using the rates in `src/lib/print-cost.ts`) plus the Articulated Dragon (`src/lib/products.ts`)
- Product pages, cart (saved in the browser), checkout with Indian address + pincode validation
- **Razorpay**: server-side order creation, Razorpay Checkout (UPI / cards / netbanking / wallets), HMAC signature verification, and a signed webhook as a backup
- **Shiprocket**: API login with token caching, automatic order + shipment creation after payment, optional auto courier (AWB) assignment and pickup scheduling, pincode serviceability check at checkout, live tracking on the order page
- Prices are always recalculated on the server from the catalog, so the browser can't change what is charged
- Free shipping over ₹999 (configurable), flat fee otherwise

## Tech

Next.js 16 (App Router) · React 19 · TypeScript · Zod · plain CSS. No database yet (orders are stored in `.data/orders.json`).

## Getting started

```bash
npm install
cp .env.example .env.local   # then fill in your test keys
npm run dev                  # http://localhost:3000
```

### 1. Razorpay (test mode)

1. Sign up at https://dashboard.razorpay.com and switch to **Test Mode**.
2. Account & Settings → API Keys → Generate Test Key. Put them in `RAZORPAY_KEY_ID` / `RAZORPAY_KEY_SECRET`.
3. Webhooks → Add New Webhook:
   - URL: `https://<your-domain>/api/webhooks/razorpay` (for local testing use a tunnel such as `ngrok http 3000`)
   - Secret: any strong random string, also put in `RAZORPAY_WEBHOOK_SECRET`
   - Events: `payment.captured`, `payment.failed`, `order.paid`
4. Use Razorpay's [test cards / UPI IDs](https://razorpay.com/docs/payments/payments/test-card-details/) to pay (e.g. UPI `success@razorpay`).

### 2. Shiprocket

1. Sign up at https://app.shiprocket.in and add a pickup address (Settings → Pickup Addresses). Note its nickname.
2. Settings → API → Configure → **Create an API User** (use a different email from your main login).
3. Fill `SHIPROCKET_EMAIL`, `SHIPROCKET_PASSWORD`, `SHIPROCKET_PICKUP_LOCATION` (the nickname) and `SHIPROCKET_PICKUP_PINCODE`.
4. Leave `SHIPROCKET_AUTO_ASSIGN_AWB=false` to review and ship orders from the Shiprocket panel yourself. Set it to `true` to auto-assign the recommended courier and schedule pickup right after payment (this uses your Shiprocket wallet balance).

Shiprocket has no separate sandbox. Orders you create with real credentials appear in your panel; cancel test orders there and don't assign AWBs for them.

If Shiprocket isn't configured, the store still works: paid orders are saved and you can ship them manually.

## How the order flow works

```
Cart ──► POST /api/checkout
          • validates address, re-prices cart on server
          • creates Razorpay order (amount in paise) and saves store order (status: created)
     ──► Razorpay Checkout popup (customer pays)
     ──► POST /api/payment/verify
          • checks HMAC_SHA256(order_id|payment_id, key_secret) == signature
          • marks order paid → creates Shiprocket order/shipment (→ optional AWB + pickup)
     ──► /order/<id>  (confirmation + Shiprocket tracking)

Razorpay ──► POST /api/webhooks/razorpay   (verifies X-Razorpay-Signature; same idempotent fulfilment
                                            if the customer closed the tab before verify ran)
```

## Project layout

```
src/
  app/
    page.tsx                      Home + catalog (category filter)
    products/[slug]/page.tsx      Product detail
    cart/ checkout/               Cart and checkout (Razorpay Checkout.js)
    order/[id]/page.tsx           Order status + tracking
    track/page.tsx                Look up an order by ID
    api/checkout                  Create store order + Razorpay order
    api/payment/verify            Verify payment signature, trigger fulfilment
    api/webhooks/razorpay         Razorpay webhook
    api/shipping/estimate         Shiprocket pincode serviceability
  lib/
    products.ts                   Catalog (edit this to add your products)
    pricing.ts                    Server-side cart pricing and package size
    razorpay.ts                   Razorpay REST client + signature checks
    shiprocket.ts                 Shiprocket REST client (auth, orders, AWB, pickup, tracking)
    fulfilment.ts                 Paid → Shiprocket, idempotent
    orders.ts                     Draft JSON-file order store
public/products/                  Placeholder product art (SVG)
```

## Adding your products

Edit `src/lib/products.ts`. Put photos in `public/products/` and point `image` at them. Set accurate packed `dimensions` (cm) and `weightKg`, since Shiprocket bills on these.

## Changing the offers bar

The moving bar at the top of every page is the list in `src/lib/offers.ts`. Sale messages read `price` and `mrp` from the catalog, and the free shipping message reads `STORE_FREE_SHIPPING_THRESHOLD`, so they match what checkout charges. There are no coupon codes yet.

## Before going live

- [ ] Replace `src/lib/orders.ts` with a real database (Postgres/Supabase/MongoDB). The JSON file won't persist on serverless hosts like Vercel.
- [ ] Admin page to view orders, mark shipped, issue refunds
- [ ] Order confirmation emails/SMS (e.g. Resend, MSG91)
- [ ] Customer accounts / order lookup that requires email or OTP (right now anyone with an order ID can see its status and items)
- [ ] Real product photos, possibly a 3D model viewer (`<model-viewer>`)
- [ ] Custom-print upload flow (STL/photo upload for lithophanes)
- [ ] GST invoice generation, legal pages (Terms, Privacy, Refund & Shipping policy). Razorpay requires these to activate live mode.
- [ ] Switch Razorpay to live keys after account activation (KYC)

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Dev server |
| `npm run build` | Production build |
| `npm start` | Run the production build |
| `npm run typecheck` | TypeScript check |
