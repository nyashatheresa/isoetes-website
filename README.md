# Isoetes

Responsive, static multi-page shipping and storefront website for shipping between the United States and Zimbabwe.

## Deploy to Vercel

1. Extract the archive and open the `isoetes` folder.
2. Create a GitHub repository and upload **all files inside the project folder** (including `vercel.json` and the `public` directory).
3. In Vercel, choose **Add New → Project**, import your GitHub repository and select the directory that contains `vercel.json` as the Root Directory.
4. Choose **Other** as Framework Preset. Keep the build command empty, installation command empty and output directory `public` (the latter is already set in `vercel.json`).
5. Click **Deploy**. All HTML pages are served directly, so no dependencies, API keys, build commands or environment variables are needed.
6. Once deployed, visit the homepage, shop, shipping, tracking, cart, about and contact directly to confirm everything is live.

Using the CLI instead: run `npx vercel` at the project root, and `npx vercel --prod` when ready for production.

## Local preview

No package installation is necessary. From the project root:

```sh
python -m http.server 8000 --directory public
```

Then open http://localhost:8000 in a browser. Do not open the HTML directly as a file: it uses site-root URLs.

## Pages and files

- `public/index.html`: homepage
- `public/shop/index.html`: searchable/filterable product preview
- `public/shipping/index.html`: route information and shipping quote enquiry
- `public/track/index.html`: tracking update enquiry
- `public/cart/index.html`: persistent shopping bag and order enquiry
- `public/about/index.html`: business information
- `public/contact/index.html`: contact information and enquiry
- `public/404.html`: not-found page
- `public/assets/style.css`: responsive styling
- `public/assets/catalog.js`: editable illustrative product catalogue
- `public/assets/app.js`: navigation, filters, cart and email enquiry flows
- `generate_pages.py`: optional HTML source generator (run from project root to regenerate all pages). The generated pages are already included.
- `vercel.json`: deployment configuration
- `public/assets/victoria-falls.webp`: AI-generated illustrative landscape, not documentary photography
- `public/assets/products.webp`: six AI-generated illustrative product photos

## Important launch details

The site is operational as a **static enquiry-based website**. Cart storage is local to the customer's browser, and quote, order, tracking and contact forms prepare email drafts to isoetesinc@gmail.com. A customer reviews the draft and sends it using their email app; the website does not send it automatically.

The example products and prices are clearly labeled as a preview catalogue. Before selling, replace them with the actual products, photos, prices and stock; edit `catalog.js`. The preview photo is a 3×2 sprite. To add actual product images, adjust the photo renderer in `app.js` to use individual image URLs instead.

To operate real e-commerce, connect a payment provider, secure backend/database, stock and order management. To support instant shipping prices or shipment statuses, connect the actual shipping rate and tracking providers. No payment processing, fabricated rate calculations, live tracking or customer database is included.

Contact provided by business: +13348590378 · isoetesinc@gmail.com. The design is based on your supplied green/cream reference, with functional inspiration from UPS.
