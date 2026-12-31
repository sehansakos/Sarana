# Oxiaura vehicle carrier service: website and dispatch system

The site for Oxiaura. Phone numbers, prices and plans are samples: change them in the staff area under Settings, without touching code. The director's message appears on the home page once you fill it in there.

## What is inside

| Who | What they can do |
|---|---|
| Visitors (Sinhala, English, Tamil) | Call or WhatsApp, send their location, follow the carrier, check a membership, see carriers by district, register as a vehicle owner, carrier owner or garage |
| Drivers | Open a private link, see the job, open Google Maps, mark each step. No app or account |
| Agents | Handle vehicle-owner enquiries, register and renew members, see their own sales and commission |
| Dispatchers | See new requests with a sound alert, choose the nearest carrier, manage carriers and garages |
| Admin | Everything, plus team accounts, plans and prices, settings, news and CSV downloads |

## 1. Run it on your computer

You need Node.js 22 (nodejs.org).

```
npm install
npm run db:setup     # creates a local database and prints the admin password once
npm run db:demo      # optional: sample carriers, garages and one member
npm run dev
```

Open http://localhost:3000 for the website and http://localhost:3000/staff for the staff area (admin@example.com).
Stop `npm run dev` before you run a `db:` command: the local database allows one program at a time.

## 2. Put it online

**Database.** Create a project at neon.com in the Singapore region. Copy the *pooled* connection string.

**Create the tables.** On your computer, copy `.env.example` to `.env.local`, fill in `DATABASE_URL`, `ADMIN_EMAIL` and `ADMIN_PASSWORD` (10 characters or more), then run `npm run db:setup`. Do not run `db:demo` on the live database. Afterwards empty `DATABASE_URL` in `.env.local`, so that local tests never touch live data.

**Code.** Put this folder in a private GitHub repository. `.env.local` is already excluded.

**Hosting.** In Vercel choose Add New > Project, pick the repository and add these environment variables before you deploy:

| Name | Value |
|---|---|
| `DATABASE_URL` | the pooled Neon string |
| `SITE_URL` | `https://yourdomain.lk`, no slash at the end |

Vercel's free Hobby plan is for non-commercial use, so a business site needs Pro. The included `Dockerfile` is the alternative for your own server; put it behind HTTPS (for example with Caddy), because staff sign-in needs HTTPS.

**Domain.** Register the name at domains.lk, add it in Vercel under Settings > Domains, and create the DNS records Vercel shows. Update `SITE_URL` if it changed, then redeploy.

**First sign-in.** Open `/staff`, go to Settings, and set the name, hotline, WhatsApp, office, fees and plans.

## 3. Optional messages

* **SMS to customers:** open an account at text.lk, get a sender ID approved, then set `TEXTLK_API_KEY` and `TEXTLK_SENDER_ID`. Customers get a message when the request arrives, when a carrier is chosen and when it reaches them.
* **Telegram alert to your team:** make a bot with @BotFather, add it to your group, then set `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_ID`.

Without these, dispatchers still send links by WhatsApp with one click.

## 4. Check before you open to the public

- [ ] The hotline is answered day and night, and `/staff` no longer shows the sample-number warning
- [ ] Prices, free distance and extra-km rate are your real ones
- [ ] At least one carrier is registered in each district you promise to serve
- [ ] A lawyer has read the Terms and Privacy pages (text is in `lib/i18n.ts`, under `legal`), including your duties under Sri Lanka's Personal Data Protection Act
- [ ] A native reader has checked the Sinhala and Tamil text (`lib/i18n.ts`)
- [ ] The business is registered, and you have agreements with carriers about pay, damage and their own insurance
- [ ] The "with insurance" plan is backed by a signed agreement with a licensed insurer for the Rs 1 million cover. It starts switched off. Turn it on in Settings with **On sale: Yes**
- [ ] You ran one real test: request help from a phone, assign a carrier, open the driver link, finish the job
- [ ] An uptime monitor watches `/api/health`, and you know how to restore a Neon backup

## Daily use

1. A request appears under **Jobs** with a sound. Keep that page open.
2. Choose a carrier, enter the minutes, press **Assign**, then **Send job to driver**.
3. The driver marks each step from the link. The customer sees it live.
4. Enter the distance and charge when the job ends.

Carriers get jobs only while they are **Available**, so set that under Carriers at the start of a shift.

## Good to know

* Payments are recorded by staff (cash, bank transfer or card). There is no online card payment; that needs a merchant account such as PayHere.
* Distance to a carrier is a straight line from its home district, not live GPS.
* Lost admin password: put a new `ADMIN_PASSWORD` in `.env.local`, then run `npm run db:setup -- --reset-password`.
* District map: MapSVG, CC BY 4.0. Keep the credit line under the map. Fonts: Barlow and Noto Sans, SIL Open Font License.

## Where things are

`app/(public)` website, `app/(staff)` staff area, `lib/i18n.ts` all public text, `lib/jobs.ts` dispatch rules, `app/globals.css` colours and layout, `db/schema.sql` database.
