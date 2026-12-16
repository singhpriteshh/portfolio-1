# Pritesh Singh — Portfolio

Next.js (App Router) + Tailwind v4 + Framer Motion + Lenis.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
```

Set `NEXT_PUBLIC_SITE_URL` to your live domain (used for canonical URL, sitemap, Open Graph and structured data).

Contact form uses EmailJS: copy `.env.example` to `.env.local` and fill the keys.
Edit all content in `lib/data.ts`. The contact form sends `name`, `email`, `project_type` and `message` — add `project_type` to your EmailJS template.
