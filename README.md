# 👑 Kettle King of Nevada — Website

**Gourmet Flavors. Hand-Popped Perfection.**
Premium, interactive website for Kettle King of Nevada (Sparks, NV) — gourmet hand-popped kettle corn.

Designed & developed by **[Nexora Digital LLC](https://www.nexoradigital.live)**.

---

## ✨ Features

| Area | What it does |
| --- | --- |
| **Cinematic hero** | Product lineup beneath a golden crown, desktop mouse parallax, popcorn "pop" bursts on buttons |
| **Royal Lineup** | The 11 official menu flavors with bag pictures and filters. Shows 4, then "Click here to view more" |
| **Fundraisers** (`/fundraisers`) | Vintage *Kettle King Gazette* landing page, animated 45% stat, live earnings calculator, inquiry form |
| **Events** | Upcoming cards (directions, Google/ICS calendar, event pickup), month calendar, past pop-ups. Events auto-move to *past* using America/Los_Angeles time |
| **Gallery** | Masonry gallery with full-screen lightbox, swipe, zoom, video playback |
| **Shopping bag** | Slide-out bag saved in `localStorage`; change quantities, Cash App link with "wait for confirmation" notice |
| **Order inquiry** (`/order`) | Full summary + customer form, sent server-side via Resend; prefilled email/SMS fallback when email isn't configured |
| **SEO** | Metadata, Open Graph, LocalBusiness/Product/FAQ JSON-LD, `sitemap.xml`, `robots.txt` |

Stack: Next.js (App Router) · React · TypeScript · Tailwind CSS v4 · Framer Motion · Lucide · React Hook Form · Zod · Resend.

---

## 🚀 Getting started

```bash
npm install
cp .env.example .env.local   # then fill in values (see below)
npm run dev                  # http://localhost:3000
```

Production build:

```bash
npm run build && npm start
```

Requires Node.js 20+.

---

## 🔐 Environment variables

| Variable | Required | Description |
| --- | --- | --- |
| `RESEND_API_KEY` | Yes, for forms | Secret key from [resend.com/api-keys](https://resend.com/api-keys). **Server-only — never exposed to the browser.** |
| `OWNER_EMAIL` | Yes | Where inquiries are delivered. Default: `kettlekingofnevada@gmail.com` |
| `EMAIL_FROM` | Yes, for forms | Verified sender, e.g. `Kettle King of Nevada <orders@kettlekingofnevada.com>` |
| `NEXT_PUBLIC_SITE_URL` | Recommended | Live URL, e.g. `https://kettlekingofnevada.com` (used for SEO, sitemap, social previews) |

> If `RESEND_API_KEY` or `EMAIL_FROM` are missing, forms **never** show a fake success. Visitors instead get one-tap **Email** and **Text** buttons with their full request prefilled.

---

## ✉️ Email setup (Resend)

1. Create a free account at [resend.com](https://resend.com).
2. **Domains → Add Domain** and add the business domain. Add the DNS records Resend shows (SPF/DKIM) at your domain registrar and wait for *Verified*.
3. **API Keys → Create API Key** (Sending access). Copy it into `RESEND_API_KEY`.
4. Set `EMAIL_FROM` to an address on the verified domain, e.g. `Kettle King <orders@yourdomain.com>`.
5. Redeploy. Test each form: order, fundraiser, event invitation, contact.

*Quick test without a domain:* `EMAIL_FROM="Kettle King <onboarding@resend.dev>"` only delivers to the email that owns the Resend account.

What gets sent:
- **Owner email** — subject `New Kettle King Order Inquiry – [Customer Name]`, with customer info, contact & pickup details, every flavor and quantity, special instructions, submission time (Pacific) and a unique reference number (e.g. `KK-261215-7QF2`). *Reply* goes straight to the customer.
- **Customer acknowledgment** — "Thank you for creating something delicious with Kettle King!… Your order is pending confirmation."

Protection built in: client + server Zod validation, honeypot field, minimum fill time, per-IP rate limiting (5 per 10 min per form), idempotency keys to stop duplicate submissions.

---

## ▲ Deploying to Vercel

1. Push this repo to GitHub (already done for `kittlecorn`).
2. In Vercel: **Add New → Project → Import** the repo. Framework is auto-detected as Next.js.
3. Add the environment variables above under **Settings → Environment Variables** (Production + Preview).
4. **Deploy.** Add the custom domain under **Settings → Domains**, then set `NEXT_PUBLIC_SITE_URL` to it and redeploy.

The homepage revalidates hourly, and events are also re-checked in the visitor's browser, so expired items disappear on time.

---

## 🛠 Updating content (no design changes needed)

All business content lives in `/data`:

| File | Edit to… |
| --- | --- |
| `data/business.ts` | Phone, email, Instagram, Cash App, service area, tagline |
| `data/flavors.ts` | Add/rename flavors, set `available: false` to hide, add a confirmed `price`, set heat, change how many show first |
| `data/about.ts` | Owner name, photo and bio (shows "Bio coming soon" until filled in) |
| `data/events.ts` | Add upcoming pop-ups (ISO time with Pacific offset, e.g. `2027-03-14T10:00:00-07:00`). Past events move automatically |
| `data/fundraisers.ts` | 45% share, calculator defaults, organization list, steps |
| `data/gallery.ts` | Gallery photos/videos and captions |
| `data/faq.ts` | FAQ questions and answers |

**Adding a new event**
```ts
{
  id: "spring-market-2027",
  name: "Spring Farmers Market",
  start: "2027-04-10T09:00:00-07:00",
  end: "2027-04-10T14:00:00-07:00",
  venue: "Victorian Square",
  address: "Victorian Ave",
  city: "Sparks, Nevada",
  image: "/images/events/spring-market-2027.webp", // optional
},
```

**Changing the bag price**
```ts
// data/flavors.ts
export const bagPricing = { size: "½ gallon bag", price: 12, eventDeal: { qty: 2, price: 20 } }
```

**Gallery** — `GALLERY_PREVIEW_COUNT` in `data/gallery.ts` sets how many show before "Click here to see more".

**Fundraiser packet** — the PDFs in `public/downloads` are printed from `print/fundraiser-packet.html`.

Images live in `/public/images/{logo,flavors,products,events,gallery,promotions,video}` and video in `/public/videos`.

---

## 💳 Payments

**Online checkout** (`/checkout`) runs in one of three modes, chosen automatically in `lib/server/checkout.ts`:

| Mode | When | What happens |
| --- | --- | --- |
| Square | `SQUARE_ACCESS_TOKEN` + `SQUARE_LOCATION_ID` set | Customer pays on Square's hosted page |
| Demo | No Square keys, on a Vercel preview, in local development, or with `CHECKOUT_DEMO=true` | Full flow, clearly labeled, no money and no order |
| Request | Live site without Square keys | Checkout hidden, order request form used instead |

**Connecting Square**
1. In the [Square Developer Console](https://developer.squareup.com/apps), the owner creates an app and invites you or adds the keys to Vercel themselves.
2. Test first: add the **Sandbox** access token and location ID with `SQUARE_ENVIRONMENT=sandbox`.
3. Under **Webhooks**, subscribe `https://YOUR-DOMAIN/api/webhooks/square` to `payment.created` and `payment.updated`. Copy its signature key to `SQUARE_WEBHOOK_SIGNATURE_KEY`.
4. Set `NEXT_PUBLIC_SITE_URL` to the live domain, plus the Resend variables, so paid-order emails go out.
5. Place a sandbox order. Then switch to the **Production** token, location, webhook key and `SQUARE_ENVIRONMENT=production`, redeploy, and make one small real order and refund it.

Prices are worked out on the server from `data/flavors.ts`. Orders and refunds are managed in the Square Dashboard. Order requests still end in Cash App after the owner confirms.

---

## 📁 Project structure

```
app/                 routes (/, /fundraisers, /order, /privacy, /terms), API routes, SEO
  api/order-inquiry  api/fundraiser  api/event-inquiry  api/contact
components/          Navigation, Hero, FlavorCard, AboutSection,
                     FundraisingCalculator, EventCalendar,
                     ShoppingBag, InquiryForm, Gallery, Footer, forms/, popcorn/
data/                editable business content
lib/                 schemas (Zod), utilities, events, payments, server email handler
public/              images, video
```

© 2026 Kettle King of Nevada. All Rights Reserved.
