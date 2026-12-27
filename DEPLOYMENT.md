# Isoetes on Vercel

## Deploy the included source
1. Extract the ZIP. Import the extracted folder into a GitHub repository, then choose **Add New Project → Import Git Repository** in Vercel. Alternatively, run `bunx vercel` from the extracted folder. Vercel does not deploy source ZIP files directly through its normal project import screen.
2. Keep the included `vercel.json`: install with `bun install --frozen-lockfile`, build with `bun run build`. Nitro generates Vercel's server output; do not set a static `dist` directory or SPA rewrites.
3. The ZIP contains local image files, so images do not depend on Lovable's asset proxy.
4. The included `.env` has only the public Lovable Cloud connection settings. In Vercel Environment Variables copy `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` from it, for Preview and Production. No private database key is needed: enquiries use an insert-only public connection. Visitors cannot read messages.
5. Deploy and check the contact form once on the Vercel URL. No actual Vercel deployment has been performed here.

## Enquiries and email
Shipping requests, product enquiries and contact messages save to `contact_submissions` in Lovable Cloud. Open Lovable → More → Database → contact_submissions to read them. Owner notifications on Lovable use the project's managed key. That key is not included in the ZIP. Vercel still saves enquiries without it, but owner notification emails on Vercel need a valid Lovable API key configured privately as `LOVABLE_API_KEY` or a separately configured email service. Never add a private key to a `VITE_` variable.

## What is ready, and what is not
All seven pages and navigation, quote enquiry forms, product-specific enquiries, phone/email/WhatsApp links, FAQ and mobile navigation are included. The sample mixed-product catalogue is labelled as illustrative: replace it with real stock, photos and prices. There is no payment checkout. Carrier tracking is not connected, and the tracking page says so rather than inventing statuses. The latest waterfall screenshot design is used; no additional paid video was generated. The waterfall picture is cropped from the supplied screenshot; a full-resolution original would improve clarity.
