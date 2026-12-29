# Isoetes on Vercel

## Deploy this ZIP
1. Extract the ZIP first. Do not upload the source ZIP directly to Vercel's Git import screen.
2. Make sure the folder you choose contains `package.json`, `bun.lock`, `vercel.json` and `src/`. If extraction created a nested folder, select that inner folder as the project root.
3. Either import the extracted folder into a GitHub repository and choose **Add New Project → Import Git Repository** in Vercel, or open a terminal in the extracted folder and run `bunx vercel` after signing in to Vercel. Use `bunx vercel --prod` for production.
4. Keep the included `vercel.json`. Its install command is `bun install --frozen-lockfile` and its build command is `bun run build`. Do not set a static `dist` output directory or add SPA rewrites; the build generates Vercel's server output in `.vercel/output`.
5. In Vercel Environment Variables, add `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` for Preview and Production. Copy their values from the included `.env`. These are public connection settings; no private database key is needed for enquiries.
6. Deploy, then test the contact form once on the Vercel URL.

## Included files
- All seven pages, shared navigation and footer, mobile menu, shipping and product enquiry forms, FAQ, phone/email/WhatsApp links and tracking assistance.
- Local images in `public/media/`, including the sharp 2048 × 1152 Victoria Falls homepage photograph. The deployed site does not depend on Lovable's image proxy.
- The Vercel configuration, lockfile, source code, tests and public environment template.

## Enquiries and email
Shipping requests, product enquiries and contact messages save to `contact_submissions` in Lovable Cloud. Open Lovable → More → Database → contact_submissions to read them. Visitors cannot read messages.

Owner notification emails on Lovable use the project's managed key. That private key is not included in the ZIP. Vercel still saves enquiries without it, but owner notification emails on Vercel need a valid Lovable API key configured privately as `LOVABLE_API_KEY`, or a separately configured email service. Never add a private key to a `VITE_` variable.

## Verification performed
The package was checked with a clean `bun install --frozen-lockfile`, a production `bun run build`, all five automated tests, direct execution of the generated Vercel server function for all seven pages, and a browser check of the homepage image and mobile navigation. An actual Vercel deployment still requires your Vercel account.

## What still needs real business content
The mixed-product catalogue is labelled as illustrative: replace it with real stock, photos and prices. There is no payment checkout. Carrier tracking is not connected, and the tracking page says so rather than inventing statuses. No additional paid video was generated.
