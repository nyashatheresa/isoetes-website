# Isoetes — Render deployment

This archive contains the complete Isoetes website: seven responsive HTML pages, the Victoria Falls hero, product illustrations, styling, interactive cart and quotation/enquiry forms. This revision is configured for **Render** and requires no third-party dependencies.

## 1. Upload to GitHub

Extract the ZIP. Upload the **extracted files and folders** to the root of the GitHub repository. Do not upload the ZIP itself or put everything inside an additional project folder.

The repository root should contain:

```
isoetes-website/
├── package.json
├── package-lock.json
├── render.yaml
├── server.mjs
├── scripts/
│   └── build.mjs
├── public/
│   ├── index.html
│   ├── 404.html
│   ├── assets/
│   ├── shop/
│   ├── shipping/
│   ├── track/
│   ├── cart/
│   ├── about/
│   └── contact/
└── README.md
```

The build creates `dist/` automatically. Commit all supplied files, including the entire `public/` directory. You don't need to upload a generated `dist/` or `node_modules/` directory.

## 2. Recommended: Render Static Site

Go to https://dashboard.render.com/ and either create a new Static Site or use the existing one if it is already a Static Site. Connect your GitHub repository and configure:

| Setting | Value |
|---|---|
| Service Type | Static Site |
| Name | isoetes-website |
| Branch | main |
| Root Directory | Leave blank (repo root) |
| Build Command | npm run build |
| Publish Directory | dist |

If your current settings show `bun install --frozen-lockfile && bun run build`, replace that command with **npm run build**. No installation step is necessary: the project has no third-party dependencies. The included package.json supplies the build command. Save the settings and deploy the latest commit.

If you instead want Render to read the included configuration automatically, choose **New → Blueprint**, connect this repository, review the proposed Static Site and deploy it. The root-level render.yaml contains the same static site configuration.

## 3. Optional: if you already created a Render Web Service

A Static Site is recommended. If you choose to keep an existing Node Web Service, the included zero-dependency Node HTTP server supports it. Use:

| Setting | Value |
|---|---|
| Runtime | Node |
| Root Directory | Leave blank |
| Build Command | npm run build |
| Start Command | npm start |

There is no publish directory setting for a Web Service. The server listens on Render's PORT on 0.0.0.0 and serves all pages and assets, including direct links and a custom 404 page. Render's plan selection and account requirements apply.

## 4. Local verification

Node 20 or later:

```sh
npm run build
npm start
```

Visit http://localhost:3000. Alternatively, serve the `public` directory directly with any static HTTP server.

## Launch details

This is the same website as the approved preview. Sample products and prices are marked illustrative. Cart data remains in the browser. Forms prepare email enquiries for isoetesinc@gmail.com; they do not submit to a backend automatically. Live tracking, rates, inventory and payment processing require separate production integrations. Contact: +13348590378 and isoetesinc@gmail.com.

The website source is under `public/`. Edit products in `public/assets/catalog.js`, styles in `public/assets/style.css`, and behaviors in `public/assets/app.js`. The supplied optional Python script can regenerate the pages. Run `npm run build` after changes.
