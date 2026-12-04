# Mahesh Dhole — Personal Brand Website

Personal brand and client-acquisition site for Mahesh Dhole, Full-Stack Developer. React 18, TypeScript, Vite,
Tailwind CSS and GSAP, deployed on Netlify.

## Run locally

```bash
npm install
cp .env.example .env.local   # then fill in the EmailJS values
npm run dev                  # http://localhost:8080
npm run lint
npm run build && npm run preview
```

## Where things live

| Path | What it holds |
| --- | --- |
| `src/data/site.ts` | Name, positioning, links, process steps, testimonials, and the **placeholders** (`email`, `bookingUrl`, `portrait`) |
| `src/data/projects.ts` | Case studies (home page cards and `/work/:slug` pages) |
| `src/data/experience.ts` | Jobs, education, publication |
| `src/data/services.ts`, `src/data/skills.ts` | Services, contact-form options, skills |
| `src/components/sections/` | One component per home page section |
| `src/components/layout/` | Header, footer, section heading, background grid |
| `src/components/projects/` | Project split view, system layers, QR demo |
| `src/components/ui/` | Split divider, code portrait, neutral UI illustrations |
| `src/index.css` | Design tokens ("Quiet Studio") and component styles |

All content is factual: only add verified information. A value left as `null` in `site.ts` hides its UI.

- **Add a portrait:** put the images in `public/images/` and set `site.portrait`. The hero switches to the
  photo / code split portrait and the About card shows the photo.
- **Add testimonials:** add genuine, attributable entries to `testimonials` in `site.ts`; the section appears.

## Contact form

The form sends through EmailJS using `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID` and
`VITE_EMAILJS_PUBLIC_KEY`. If they are missing at build time, the form is disabled and shows a "being set up"
notice pointing to LinkedIn. It never shows success unless EmailJS accepts the message.

Spam protection: hidden honeypot field, minimum fill time, EmailJS rate limit (one send per 30 s per browser)
and headless-browser blocking. In the EmailJS dashboard, restrict the public key to your domain.

## Deploy (Netlify via GitHub Actions)

`.github/workflows/deploy.yml` builds and deploys on every push to `main`. Repository secrets needed:
`NETLIFY_AUTH_TOKEN`, `NETLIFY_SITE_ID`, and the three `VITE_EMAILJS_*` values above.

`public/_redirects` lets case-study URLs load directly; `public/_headers` sets security and cache headers.
When the domain changes, update `site.url` in `src/data/site.ts`, the URLs in `index.html`,
`public/sitemap.xml` and `public/robots.txt`.
