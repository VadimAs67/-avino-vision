window.STORE_CONFIG = {
  brandName: "AVINO Vision",
  supportEmail: "support@avinovision.com",
  supportPhone: "+372 5555 5555",
  whatsappNumber: "",
  businessHours: "Mon–Fri, 9am–6pm",
  addressHtml: "Tallinn, Estonia",
  instagramUrl: "",
  tiktokUrl: "",
  facebookUrl: "",
  freeShippingThreshold: 50,
  standardShippingPrice: 6.90,

  /*
    Stripe Checkout prep:
    1) Keep enabled: false until you finish the server setup.
    2) After setup, change enabled to true.
    3) The backend endpoint stays /api/create-checkout-session when you run the included Node server.
  */
  stripeCheckout: {
    enabled: true,
    endpoint: "/api/create-checkout-session"
  },

  /*
    Optional fallback only. Leave empty when you use Stripe Checkout.
  */
  cartCheckoutUrl: "",
  productCheckoutUrls: {
    1: "",
    2: "",
    3: "",
    4: "",
    5: ""
  }
};
