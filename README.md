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

Fields: full name, email address, subject, project type, budget (optional) and message. The form sends through
EmailJS; the library loads only when someone submits. It shows success only after EmailJS confirms delivery,
and a clear error (with LinkedIn as a fallback) otherwise. Spam protection: hidden honeypot field, minimum fill
time, EmailJS rate limit (one send per 30 s per browser) and headless-browser blocking.

### Environment variables

| Name | Where to find it |
| --- | --- |
| `VITE_EMAILJS_SERVICE_ID` | EmailJS > Email Services > your service |
| `VITE_EMAILJS_TEMPLATE_ID` | EmailJS > Email Templates > your template |
| `VITE_EMAILJS_PUBLIC_KEY` | EmailJS > Account > General > Public key |

Locally they go in `.env.local` (git-ignored; see `.env.example`). For the live site they must be **GitHub
repository secrets** with the same names, because GitHub Actions builds the site. If they are missing, the
form shows a "being set up" notice instead of failing silently.

The **recipient** is the template's "To email" in EmailJS, not a variable in this repository, so it stays
server-side. To use your professional inbox, change it there (or connect that mailbox as a new EmailJS email
service and update `VITE_EMAILJS_SERVICE_ID`).

### Template variables

The form sends one variable per field: `{{from_name}}`, `{{from_email}}`, `{{reply_to}}`, `{{subject}}`,
`{{project_type}}`, `{{budget}}` ("Not specified" if left blank), `{{message}}` (the client's text only) and
`{{sent_at}}` (UTC). Set the template's Reply-To to `{{reply_to}}` so replying answers the client directly.
Any other variable in the template (for example `{{name}}` or `{{company}}`) will arrive empty.

### If messages stop arriving

1. Send a test from the site and open the browser console: the form logs the EmailJS status code.
2. `412 Gmail_API: Invalid grant` means the Gmail connection in EmailJS expired: EmailJS > Email Services >
   your Gmail service > Reconnect.
3. "Being set up" notice on the live site means the GitHub secrets are missing: add them and redeploy.
4. `403` usually means the domain isn't on the public key's allowlist (EmailJS > Account > Security).

## Deploy (Netlify via GitHub Actions)

`.github/workflows/deploy.yml` builds and deploys on every push to `main`. Repository secrets needed:
`NETLIFY_AUTH_TOKEN`, `NETLIFY_SITE_ID`, and the three `VITE_EMAILJS_*` values above.

`public/_redirects` lets case-study URLs load directly and sends `maheshdhole.netlify.app` to
`https://maheshdhole.com` (301), so search engines see one address; `public/_headers` sets security and cache
headers. If the domain changes, update `site.url` in `src/data/site.ts`, the URLs in `index.html`,
`public/sitemap.xml`, `public/robots.txt` and the first rule in `public/_redirects`.

## Motion and performance

Scroll entrances and the hero intro are CSS (transitions and keyframes in `src/index.css`); `useReveal` only
adds an `.in` class via IntersectionObserver. Avoid creating GSAP tweens for page content on load: each one
reads computed styles and forces a full-page style recalculation. GSAP is used for the mobile menu, magnetic
buttons, the cursor label and the split-divider sweep. All motion is off for `prefers-reduced-motion`.
