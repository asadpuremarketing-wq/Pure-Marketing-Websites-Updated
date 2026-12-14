# Pure Marketing Website

Marketing site for [Pure Marketing](https://www.puremarketing.ca), a Hamilton, Ontario agency for local service businesses. It is built with Next.js 14 (App Router), TypeScript, Tailwind CSS and Framer Motion.

The site sells three core services. The page source for each is in `app/(pages)/services/`:

| Service | URL |
|---|---|
| Lead Generation & Customer Acquisition (flagship) | `/services/lead-generation` |
| Social Media Management | `/services/social-media-management` |
| AI Automation (AI receptionist, booking, CRM) | `/services/ai-automation` |

The site shows no pricing. Every CTA leads to booking a consultation or requesting a custom proposal.

## Getting started

```bash
npm install
cp .env.example .env.local   # fill in SMTP and Supabase values
npm run dev                  # http://localhost:3000
```

| Script | What it does |
|---|---|
| `npm run dev` | Development server |
| `npm run build` / `npm start` | Production build and server |
| `npm run lint` | ESLint (Next.js rules) |
| `npm test` | Unit tests (Node's built-in test runner, `tests/`) |

## Project layout

```
app/
  (pages)/services/     Services hub + the three service landing pages
  (pages)/industries/   Industry landing pages + /industries hub
  (pages)/locations/    City pages + /locations hub
  (pages)/blog/         Blog index and [slug] posts (content in lib/blog-content)
  (pages)/results/      Client results (real clients only)
  api/contact/          Contact form → email
  api/book-call/        Call booking → Supabase + email; /slots lists free times
  sitemap.ts, robots.ts SEO
components/
  templates/            ServicePageTemplate, IndustryFullPageTemplate, CityPageTemplate, HubPage
  sections/             Homepage and shared page sections
  ui/                   Buttons, modal, SpamGuard, ClickTracker, ...
lib/
  services.ts           Single source of truth for the three services and industry links
  seo.tsx               BASE_URL, JSON-LD helpers (Service, FAQPage, BreadcrumbList)
  form-security.ts      HTML escaping, validation, honeypot/fill-time check, rate limit
  analytics.ts          GA4 event helpers (generate_lead, book_call, phone/email clicks)
  social-clients.ts     Real social media clients shown on the site
public/llms.txt, llms-full.txt   Summaries for AI search engines
```

## Editing content

- **Services:** change names, summaries and components in `lib/services.ts`. The navbar, footer, homepage, contact form options and schema all read from it. Page copy lives in each service's `page.tsx` config.
- **Industries / locations:** each page is a config object passed to its template. Add new ones to `INDUSTRY_LINKS` in `lib/services.ts` and to `app/sitemap.ts`.
- **Blog:** add metadata to `lib/blog-posts.ts`, add a content component in `lib/blog-content/`, and register it in `BLOG_CONTENT` in `app/(pages)/blog/[slug]/page.tsx`.
- **AI call demo:** set `demo.src` in `app/(pages)/services/ai-automation/page.tsx` to a real recording (for example `/audio/ai-receptionist-demo.mp3`). The "Hear It in Action" section only appears once a recording is set.
- **Claims:** use only real reviews, clients and numbers. Don't add testimonials, statistics or guarantees that can't be backed up.

## Forms and spam protection

Both public endpoints (`/api/contact`, `/api/book-call`):

- validate and length-limit every field
- escape all user input before putting it in an HTML email
- silently drop bots: a hidden honeypot field (`company_website`) or a submission made within 3 seconds of the form loading gets a fake success response
- rate-limit per IP: 5 per 10 minutes for contact, 3 for bookings

The rate limiter is in-memory. On serverless hosting each instance counts on its own, so it blunts bursts but is not a global limit. Swap in a shared store such as Upstash Redis if abuse becomes a problem.

## Analytics

GA4 events fired from the client:

| Event | When |
|---|---|
| `generate_lead` | Contact form submitted; `form` and `service` params |
| `book_call` | Call booked in the booking modal |
| `phone_click` / `email_click` | Any `tel:` or `mailto:` link clicked |

Mark `generate_lead` and `book_call` as key events in GA4.

## Payments

The site takes no payments: there is no Stripe or checkout code. Old `/checkout` URLs redirect to `/contact`.

## Deployment

The site is built for Vercel: import the repo and set the environment variables from `.env.example`. Security headers (HSTS, nosniff, frame options, referrer and permissions policy) and redirects for retired URLs are in `next.config.mjs`.

## Design system

- **Colours:** background `#F7F4EF`, secondary background `#EFECE6`, card `#FDFCFA`, accent `#D97757`, text `#1A1714`, secondary text `#6B6560`.
- **Type:** Playfair Display (`font-serif`) for headings, Inter (`font-sans`) for body text and UI.
