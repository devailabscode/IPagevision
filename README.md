# IPage Vision website

Source of https://www.ipagevision.com. React, Vite and Tailwind CSS, hosted on Vercel. Changes to `main` go live automatically.

## Run locally

1. `npm install`
2. `npm run dev`

`npm run build` writes the finished site to `dist`, with one HTML file per page, `404.html` and `sitemap.xml`.

## Where things are

- Page titles and search descriptions: `src/seo.ts`. A new page needs an entry here and a route in `src/App.tsx`.
- Menu links, gallery renders and client logos: `src/constants.ts`.
- Contact email and WhatsApp number used by the forms: `src/enquiry.ts`.
- Web-sized images: `public/img`, made by `node scripts/optimise-images.mjs` from the originals.

The chat widget in `src/components/chatbotComponents` is not connected. Never put a service key in this code: everything in it is public.
