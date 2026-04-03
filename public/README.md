# AVINO Vision — launch-ready static storefront

## What works
- Home page and separate Shop page
- Product detail pages
- Cart drawer with localStorage persistence
- Checkout summary
- Checkout order request via email
- Support/contact form via email

## Before going live
Open `assets/js/store-config.js` and replace:
- supportEmail
- supportPhone
- addressHtml
- social links

You can also add:
- cartCheckoutUrl
- productCheckoutUrls

## Local preview
Run:

```bash
npx serve .
```


## Final launch note
This package has Home and Shop as separate pages, a centered Shop hero block, working cart + checkout summary, and email-based order requests by default.
