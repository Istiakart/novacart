# NovaCart — Fresh rebuild

## Files
- `index.html` — storefront, cart drawer and demo checkout
- `product.html` — product detail page
- `assets/css/style.css` — shared responsive styles
- `assets/js/products.js` — single product catalogue
- `assets/js/store.js` — shared cart and ecommerce dataLayer events
- `assets/js/home.js` — storefront/cart interactions
- `assets/js/product.js` — product detail interactions

## Deploy to Cloudflare Pages
1. Extract this ZIP.
2. Replace the contents of the GitHub repository root with the extracted files and folders.
3. Commit and push to the connected repository.
4. Cloudflare Pages should deploy automatically. No build command is needed; output directory is `/`.

## Tracking
The GTM container ID currently used is `GTM-NDXGJKRK`.
The site pushes `view_item`, `add_to_cart`, `begin_checkout`, and `purchase` ecommerce events to `dataLayer`.
To send events to GA4 or Meta, configure the corresponding tags/triggers in that GTM container. No GA4 Measurement ID or Meta Pixel ID was supplied, so none has been invented or hardcoded.
Checkout is a demo only. It does not process payments or send customer name, phone, or address to analytics.

## Cart
A fresh storage key `novacart_cart_v2` is used to avoid conflicts with old test data.
