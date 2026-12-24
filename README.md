# Solzy's Scents & More

A responsive Next.js storefront for a boutique fragrance and lifestyle business.

## Run locally

1. Install Node.js 20.9 or newer.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_SITE_URL`.
4. Run `npm run dev` and open http://localhost:3000.
5. Run `npm run build` before deploying.

## Deploy to Vercel

Import this GitHub repository in Vercel. Use the Next.js preset, repository root as the root directory, and `main` as the production branch. Add `NEXT_PUBLIC_SITE_URL` with the production URL. For server-side email, add `RESEND_API_KEY` after implementing/connecting a verified Resend sender; the current forms use a clear mailto handoff so messages are never silently discarded.

## Edit the catalogue

All product content is in `data/products.ts`. Add a product object to the source list, choose a unique two-digit image number, set the category, price and description, and mark whether the price is estimated. The product, pricing and portfolio views read from this one file.

## Replace product photos

Replace the matching JPEG in `public/images/products/` while keeping its filename (for example, replace `product-01.jpg`). The site uses local images and Next Image. To add another photo, add the file, then point the product's `image` field in `data/products.ts` to its path.

## Contact forms

The contact and booking forms validate required fields and prepare an email draft addressed to `divineshaibu78@gmail.com`. The visitor must press Send in their email app. The WhatsApp order link is configured for +234 810 001 5926. Update these values in `components/Footer.tsx`, `components/ContactForms.tsx`, `components/ProductCard.tsx`, `app/contact/page.tsx` and `app/api/contact/route.ts` if they change.

## Notes before launch

Catalogue prices are estimated guide prices and should be confirmed. The homepage sample testimonials are illustrative copy and must be replaced with genuine, permissioned customer reviews before being presented as actual testimonials. Confirm product names, descriptions, stock, delivery terms and service area before accepting orders.
