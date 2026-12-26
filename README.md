# All In One Holidays website

Next.js (App Router), TypeScript and Tailwind CSS. Every page is prerendered at build time.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start   # production
```

Requires Node.js 20.9 or newer. Rebuild after any content or image change.

## Before launch

1. **Logo**: in place at `public/images/logo.png`. To replace it, save the new PNG under a new name and update `images.logo` in `lib/config.ts`.
2. **Homepage hero**: save your photo as `public/images/hero/kashmir-hero.jpg` (about 2400 x 1350). Until then a navy lattice pattern shows.
3. **Domain**: `https://www.allinoneholidays.com` is the default in `lib/config.ts`. Set `NEXT_PUBLIC_SITE_URL` only if it changes.
4. **Prices**: every price in `data/packages.ts` is a placeholder. Enter real ones, then set `pricing.indicative` to `false` in `lib/config.ts`.
5. **WhatsApp**: check that the number in `lib/config.ts` (`whatsapp`) is registered on WhatsApp.
6. **Reviews**: replace the samples in `data/testimonials.ts`, or set `showSampleTestimonials` to `false`.
7. **Access notices**: check the current status of Bangus, Gurez and Doodhpathri (`accessNotice` in `data/`).
8. **Policies**: have the Privacy Policy and Terms reviewed. They are general drafts.

## Where to edit

| What | File |
| --- | --- |
| Company details, phones, WhatsApp, social links, switches | `lib/config.ts` |
| Destinations | `data/destinations.ts` |
| Packages, prices, itineraries | `data/packages.ts` |
| Activities, FAQs, blog posts, reviews | `data/` |
| Photos, alt text, credits | `data/images.ts` |
| Colours and fonts | `app/globals.css`, `app/layout.tsx` |

Adding an entry to a data file creates its page, menu links, metadata and sitemap entry.

## Enquiry form

The form posts to `app/api/enquiry`, which emails the enquiry to the address in `lib/config.ts` and then opens `/thank-you`.
Put the Gmail **app password** in `.env.local` as `GMAIL_APP_PASSWORD` (and in your hosting panel for the live site), then restart. Never put it in the code or name it `NEXT_PUBLIC_`.
This needs hosting that runs Node.js (`next start`), not plain PHP or static hosting.

To use a PHP API or CRM instead, set `NEXT_PUBLIC_INQUIRY_ENDPOINT`. The form then sends this JSON `POST` there:

```json
{ "name": "", "mobile": "", "email": "", "company": "", "travelDate": "2027-05-01", "travellers": 4, "destination": "", "package": "", "message": "", "page": "/contact-us", "submittedAt": "ISO date" }
```

Return any 2xx status for success. Validate again on the server, limit repeat requests, and allow this site's origin (CORS) if the API is on another domain.

## Search and analytics

Set `GOOGLE_SITE_VERIFICATION` for Search Console and `NEXT_PUBLIC_GA_ID` for Analytics, then submit `/sitemap.xml`.
Google shows FAQ rich results only for certain authoritative government and health sites, so the FAQ markup is valid but should not be expected to produce them.

## Photos

Destination photos come from Wikimedia Commons under Creative Commons licences. The licences require the credits on `/image-credits`; keep them while those photos are in use.

## Bank details

Bank account details are deliberately not stored anywhere in this project. Keep them that way unless the company approves a payment page.
