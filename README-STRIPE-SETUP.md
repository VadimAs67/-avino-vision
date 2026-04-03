# Stripe setup guide

This project is already prepared for Stripe Checkout.

## 1) Install packages
Run in the project root:

```bash
npm install
```

## 2) Create your .env file
Copy `.env.example` to `.env`.

Then add your real Stripe secret key:

```env
STRIPE_SECRET_KEY=sk_test_...
PUBLIC_SITE_URL=http://localhost:4242
```

## 3) Create products and prices in Stripe
For each product in your store, create a Product and a one-time Price in the Stripe Dashboard.

Then copy each `price_...` ID into:

`server/stripe-catalog.json`

Example:

```json
{
  "products": {
    "1": { "name": "Classic Transparent Blue Light Glasses", "priceId": "price_123" }
  }
}
```

## 4) Enable Stripe on the frontend
Open:

`public/assets/js/store-config.js`

Change:

```js
stripeCheckout: {
  enabled: false,
  endpoint: "/api/create-checkout-session"
}
```

to:

```js
stripeCheckout: {
  enabled: true,
  endpoint: "/api/create-checkout-session"
}
```

## 5) Start the project
Run:

```bash
npm start
```

Open:

`http://localhost:4242`

## 6) Test
- Add a product to the cart
- Go to Checkout
- Fill the form
- Click **Continue to secure payment**

You should be redirected to Stripe Checkout.

## Live launch later
When you go live:
- set your real domain in `PUBLIC_SITE_URL`
- replace test keys with live Stripe keys
- use live Price IDs
- host the project on a Node.js-capable host

## Important
This setup is enough to start taking payments, but for automatic order fulfillment Stripe recommends also using webhooks instead of relying only on the success page.
