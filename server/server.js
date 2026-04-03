require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });

const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = Number(process.env.PORT || 4343);
const PUBLIC_DIR = path.join(__dirname, '..', 'public');
const STRIPE_SECRET_KEY = process.env.STRIPE_SECRET_KEY || '';
const PUBLIC_SITE_URL = (process.env.PUBLIC_SITE_URL || `http://localhost:${PORT}`).replace(/\/$/, '');
const ALLOWED_COUNTRIES = (process.env.STRIPE_ALLOWED_COUNTRIES || 'EE,FI,SE,LV,LT,DE,NL,FR,ES,IT,US,GB')
  .split(',')
  .map(value => value.trim().toUpperCase())
  .filter(Boolean);

const stripe = STRIPE_SECRET_KEY ? require('stripe')(STRIPE_SECRET_KEY) : null;

function loadCatalog() {
  const catalogPath = path.join(__dirname, 'stripe-catalog.json');
  return JSON.parse(fs.readFileSync(catalogPath, 'utf8'));
}

function clampQuantity(value) {
  const numeric = Number(value || 1);
  if (!Number.isFinite(numeric)) return 1;
  return Math.max(1, Math.min(10, Math.floor(numeric)));
}

function ensureStripeReady(catalog) {
  if (!stripe) {
    throw new Error('STRIPE_SECRET_KEY is missing. Add it to your .env file.');
  }
  const hasPrices = Object.values(catalog.products || {}).some(item => item && item.priceId);
  if (!hasPrices) {
    throw new Error('No Stripe Price IDs found in server/stripe-catalog.json.');
  }
}

app.use(express.json());
app.use(express.static(PUBLIC_DIR));

app.post('/api/create-checkout-session', async (req, res) => {
  try {
    const catalog = loadCatalog();
    ensureStripeReady(catalog);

    const cart = Array.isArray(req.body?.cart) ? req.body.cart : [];
    const customer = req.body?.customer || {};

    if (!cart.length) {
      return res.status(400).json({ error: 'Cart is empty.' });
    }

    const detailed = await Promise.all(
  cart.map(async (item) => {
    const productId = String(item.id);
    const catalogItem = catalog.products?.[productId];

    if (!catalogItem?.priceId) {
      throw new Error(`Missing Stripe Price ID for product ${productId}.`);
    }

    const price = await stripe.prices.retrieve(catalogItem.priceId);

    if (!price.unit_amount) {
      throw new Error(`Stripe price ${catalogItem.priceId} has no unit_amount.`);
    }

    return {
      priceId: catalogItem.priceId,
      quantity: clampQuantity(item.quantity),
      unitAmount: price.unit_amount,
      currency: price.currency
    };
  })
);

const currency = detailed[0]?.currency || 'eur';
const subtotal = detailed.reduce((sum, item) => sum + item.unitAmount * item.quantity, 0);
const shippingAmount = subtotal >= 5000 ? 0 : 690;

const line_items = detailed.map(item => ({
  price: item.priceId,
  quantity: item.quantity
}));

if (shippingAmount > 0) {
  line_items.push({
    price_data: {
      currency,
      product_data: {
        name: 'Standard shipping'
      },
      unit_amount: shippingAmount
    },
    quantity: 1
  });
}
const session = await stripe.checkout.sessions.create({
  mode: 'payment',
  billing_address_collection: 'required',
  shipping_address_collection: {
    allowed_countries: ['EE']
  },
  phone_number_collection: {
    enabled: true
  },
  line_items,
  
      success_url: `${PUBLIC_SITE_URL}/success.html?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${PUBLIC_SITE_URL}/cancel.html`,
      billing_address_collection: 'required',
      shipping_address_collection: { allowed_countries: ALLOWED_COUNTRIES },
      customer_email: customer.email || undefined,
      phone_number_collection: { enabled: true },
      metadata: {
        brand: 'AVINO Vision',
        first_name: String(customer.firstName || ''),
        last_name: String(customer.lastName || ''),
        email: String(customer.email || ''),
        phone: String(customer.phone || ''),
        address: String(customer.address || ''),
        city: String(customer.city || ''),
        postal_code: String(customer.postalCode || ''),
        country: String(customer.country || '')
      }
    });

    res.json({ url: session.url });
  } catch (error) {
    res.status(400).json({ error: error.message || 'Unable to create Stripe Checkout session.' });
  }
});

app.get('/health', (_req, res) => {
  res.json({ ok: true });
});

app.listen(PORT, () => {
  console.log(`AVINO Stripe-ready server running on ${PUBLIC_SITE_URL}`);
});
