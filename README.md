# sandrachaparro.com

Sandra Chaparro's bio site, moved from Wix to a small Next.js + Tailwind site hosted on Vercel.
Every page keeps its old Wix URL, so links and Google results keep working.

| Page | URL |
| --- | --- |
| Home | `/` |
| Services | `/services` |
| eCommerce Implementations | `/ecommerce-implementations` |
| Online Advertising | `/online-advertising` |
| Digital Strategy Consultancy | `/business-growth-strategy` |
| About Me | `/about-me` |
| Contact | `/contact-us` |
| FAQ | `/digitalmarketingconsultant` |
| Free Discovery Call | `/free-discovery-call` |
| Privacy Policy | `/privacypolicy` |

Contact details, social links, WhatsApp and Calendly links all live in `lib/site.ts`.

## English and Spanish

Every page exists in English (original URLs) and Spanish (same path under `/es`, e.g. `/es/services`).

- Page text lives in `components/pages/*.tsx`, with an `en` and an `es` block side by side. Shared UI text (menu, footer, form, buttons) is in `lib/i18n.ts`.
- The EN / ES switcher in the header keeps the visitor on the same page and remembers their choice in a `lang` cookie.
- `proxy.ts` sends first-time visitors to Spanish when Vercel sees them in a Spanish-speaking country (Spain and Latin America) or their browser's first language is Spanish. Their own choice in the switcher always wins, and search engine bots are never redirected.
- Each page has `hreflang` tags and both languages are in `sitemap.xml`, so Google shows the right version in each country.

## What replaced the Wix features

| Wix feature | Replacement |
| --- | --- |
| Contact form (home + Contact page) | Same form, sent by [Web3Forms](https://web3forms.com) (free, 250 messages/month). Set `NEXT_PUBLIC_WEB3FORMS_KEY` in Vercel. Without the key the form opens the visitor's email app instead. |
| Wix Chat bubble | Floating WhatsApp button (same WhatsApp link as the "WhatsApp me" button) |
| Instagram feed widget | Instagram link in the social icons |
| Booking | Calendly, now embedded on the Free Discovery Call page |
| Shop / payments | None on the site |

## Analytics

Vercel Web Analytics and Speed Insights are installed. Turn them on once in Vercel (**Project > Analytics > Enable**, and **Speed Insights > Enable**). Custom events tracked: `Book call click`, `WhatsApp click`, `Contact form sent`, `Discovery call booked`.

Also add the site to [Google Search Console](https://search.google.com/search-console) and submit `https://www.sandrachaparro.com/sitemap.xml`.

## Run locally

```bash
npm install
npm run dev   # http://localhost:3000
```

## Deploy on Vercel

1. In Vercel, switch to the Pro team, then **Add New… > Project > Import** `sandrachaparro-site` from GitHub. Framework preset: Next.js. No build settings to change.
2. Get a Web3Forms key: go to web3forms.com, enter `info@sandrachaparro.com`, and copy the access key from the email. In Vercel: **Project > Settings > Environment Variables**, add `NEXT_PUBLIC_WEB3FORMS_KEY`, then redeploy.
3. Check the `*.vercel.app` preview URL. Send a test message through the contact form.

## Move the domain from Wix to Vercel

Do this only after the preview looks right. The Wix site keeps working until DNS changes.

1. Vercel: **Project > Settings > Domains**, add `sandrachaparro.com` and `www.sandrachaparro.com`. Make `www` the primary and redirect the bare domain to it (matches the current Wix setup). Vercel then shows the DNS records it wants.
2. Find out where the domain's DNS is managed. If the domain was bought through Wix, it's in Wix under **Domains**.
3. **Email first:** if `info@sandrachaparro.com` runs through Google Workspace or similar, note the existing MX/TXT records and leave them untouched.
4. Either:
   - **Keep DNS at Wix (simplest):** in Wix **Domains > Manage DNS records**, change the `A` record for `@` to `76.76.21.21` and the `CNAME` for `www` to `cname.vercel-dns.com`. Check Vercel's Domains page for the exact values it shows for this project, since they can differ.
   - **Or move nameservers to Vercel:** point the domain's nameservers to `ns1.vercel-dns.com` / `ns2.vercel-dns.com` and recreate the MX/TXT email records in Vercel first.
5. Wait for Vercel's Domains page to show "Valid Configuration" (minutes to a few hours). Vercel issues HTTPS automatically.
6. Only once the site has been working on Vercel for a few days, downgrade or cancel the Wix premium plan. If the domain is registered at Wix, either keep it there or transfer it out (Wix **Domains > Transfer away from Wix**) before cancelling anything domain-related.

## Editing with v0

In v0, use **Import from GitHub** (or open the Vercel project in v0) with an account on the same Vercel team. v0's edits go back to this repo, and Vercel redeploys on every push.
