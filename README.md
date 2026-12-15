# Hender til Deg

*Hender til Deg* is Norwegian for **"Hands to You."** It offers practical help and care services to people who want support in their everyday lives, so they can stay at home longer with an easier, safer day-to-day. Browse the services, request one with a short form, and follow your request from first request to finished service.

## What is Hender til Deg?

**The problem.** Eidsvoll, Ullensaker and Hurdal share a challenge common to rural Norway: an ageing population that increasingly needs practical support to stay independent at home. Many elderly residents, people with disabilities and people in rehabilitation find everyday tasks hard to manage alone: cleaning, cooking, shopping, getting to a doctor's appointment. Public care services are stretched thin, and family members are often too busy or too far away to help consistently.

**The answer.** Hender til Deg fills that gap with flexible, reliable and personal home help, so people can stay in their own homes longer, with dignity and without stress.

**The main goal of the website** is to serve two audiences:
- Residents who need to understand quickly what is offered and feel confident enough to reach out.
- The wider community, who need to know this service exists at all.

The site is **one scrollable landing page with anchor navigation**, plus three signed-in pages for customers (and an admin variant).

| Screen | What it does |
|---|---|
| **Landing page** (`/`) | Hero, service-area map, service cards with prices, a short value message, the request form and a footer with contact details. |
| **Profile** | Personal information, saved addresses, mobile numbers and payment methods, each with edit and add buttons. |
| **History** | Every request the customer has made, with all its details and the amount. *(Admin: replaced by Services management.)* |
| **Request Status** | A five-node progress bar for each request. *(Admin: used to update the status of customers' requests.)* |

## Core Principles

**Local first.** v1 serves only the municipalities of **Eidsvoll, Ullensaker and Hurdal**. Requests for addresses outside them are not accepted yet. The list of municipalities lives in one config file, so it can grow later.

**Clear before clever.** A visitor should understand what the site is, how it works and how to request a service within seconds of landing. The hero carries a short "how it works" visual for exactly that.

**Every service is fully described.** Each service card states what the service is, where it is provided from, who delivers it, who buys it (the customer, a relative acting for them, or others) and what it costs.

**The service area is shown, not just stated.** The map shows where services are provided. The request form uses a map so the customer can pin the exact spot and write instructions for the provider.

**Requests reach the people behind the site.** Every submitted form is stored and shown to the admin side, and the assigned provider can act on it.

**Status is a journey, not a mystery.** A request moves through five fixed stages. Only the admin side moves it forward. The customer sees where it is at any time.

**Nothing is hard-deleted by accident.** Removing a service or a saved address sets `deleted_at` (soft delete). Requests are never deleted: the history stays complete, and each request keeps the **price it was ordered at**, even if the service price changes later.

**Admins control the catalogue.** Admins add or remove services and mark them available or unavailable. An unavailable service stays visible in history but cannot be requested.

**The status and the history are derived, never duplicated.** There is no separate "history" table. History is the customer's requests; the status tab is the same requests viewed by stage.

**The server owns status, price and authorship.** The client may *ask* to request a service. The server checks the user, checks the address is in the service area, snapshots the price and sets the initial stage. Only an admin can change a stage.

## Screens in Detail

These describe the *intent* of the design mock-ups, not a pixel-exact spec. Labels and URLs are expected to change. Only the **navigation bar, footer and landing sections** are built for the initial demonstration; the Profile, History and Request Status pages are designed but follow later.

### Navigation bar and footer
- **Navigation bar:** a deep-navy bar with the logo on the left and anchor links (**How it works · Services · Request · Contact**) in the middle. Sign in / the profile menu sits on the right. Hover states use Trust Blue.
- **Footer:** the contact information for Hender til Deg (phone, email, service area) on deep navy.

### Hero section (`/#top`)
A greeting that says in a few words what Hender til Deg is, a visual aid showing how it works (choose a service, fill in the form, a provider is assigned, the service is done), and a button that scrolls to the services.

### Map section (`/#area`)
A map of the places where services are provided: Eidsvoll, Ullensaker and Hurdal. It tells visitors straight away whether the service reaches them. *(Google Maps.)*

### Service section (`/#services`)
Services shown as white cards, each with a Care Green icon, a name, what it is and how it is provided, where it is provided from, who delivers it, who buys it, the price, and a **Request** button. The button scrolls to the form with that service preselected. Unavailable services are hidden from visitors. A short **value message** (a slogan or small assurance) follows the cards.

### Form section (`/#request`)
Placed just below the services:
- Full name
- Complete address, with a **map pin** to mark exactly where the provider should go
- **Instructions** for the provider (door code, floor, where to park)
- Contact phone and email
- The service requested
- Extra optional details

The submit button is Warm Orange. After submitting, the customer sees a confirmation and the request appears under **Request Status**.

### Profile (`/profile`)
After signing in, customers see their **personal information, saved addresses, mobile numbers and payment methods**. Each group has its own edit and add buttons.

### History (`/history`)
Every request the customer has made, newest first, with the service, date, address, amount paid or payable and the stage reached. Opening one shows all the details they submitted.

### Request Status (`/status`)
Each active request has a node-by-node progress bar with five stages:

| Stage | Name | Meaning |
|---|---|---|
| 1 | **Initial Request** | The customer submitted the form. |
| 2 | **Request Received** | The website tells the customer it was received and is waiting for approval. |
| 3 | **Service Provider Assigned** | A provider has been assigned. |
| 4 | **Service Ongoing** | The service is being carried out. |
| 5 | **Service Finished** | The service was provided successfully. |

The bar moves to the next node as the admin side updates the request.

### Admin side
Admins use the **same landing page**. The differences are two tabs:
- **Services** replaces History: add, remove, edit and set services available or unavailable.
- **Request Status** becomes a work queue: see incoming requests with their form details and update each one's stage, including assigning a provider.

## Key Features

**One-page landing with anchor navigation.** Hero, map, services, value message, form and footer on a single scroll.

**Service cards with prices.** Every card has what, where from, who delivers, who buys and how much.

**Request form with a map.** Name, complete address, pinned location, provider instructions, service and optional details.

**Requests delivered to the team.** Submitted forms are stored and visible on the admin side straight away.

**Five-stage request tracking.** A progress bar the customer can read at a glance.

**Amount and history.** Every request shows its amount, and the full history stays available.

**Customer profile.** Personal information, addresses, mobile numbers and payment methods, all editable.

**Admin service management.** Add, remove and toggle availability of services without a code change.

## Content Rules and Safety

- A customer can read only their **own** requests, addresses, numbers and payment details. This is enforced by RLS, not only by the UI.
- Only admins can change a request's stage, assign a provider or manage services. A client cannot send a stage or a price; the server decides both.
- Requests outside Eidsvoll, Ullensaker and Hurdal are refused with a friendly message.
- Customers are often elderly. Messages are short, calm and in plain language; errors never blame the user.
- Prices come from the service at the time of the request and are stored on the request.
- **Payment methods:** v1 stores only a label and the last digits needed to recognise a method (for example "Visa ending 4242"). **No card numbers are stored.** Taking real payments needs a payment provider and is outside the v1 budget (see [Development Budget](#development-budget)).
- Addresses, phone numbers and request details are personal data. They are never written to logs, analytics or query keys, and emails carry no more than "your request status changed".
- Customers can export their data and delete their account. Request records needed for the admin's own books are anonymised, not erased.

## Look and Feel

| Token | Hex | Used for |
|---|---|---|
| **Deep Navy** | `#1A3A5C` | Primary colour: sections, dividers, navigation bar, footer |
| **Trust Blue** | `#2A6DB5` | Secondary colour: hover on deep navy, primary buttons |
| **Care Green** | `#3A9E72` | Accents and the icons on service cards |
| **Warm Orange** | `#F47C3C` | Submission buttons and important details |
| **Soft Cream** | `#F9F5F0` | Page background; text on dark backgrounds |
| **White** | `#FFFFFF` | Cards and sections |
| **Warm Gray** | `#F0EDE8` | Dividers and borders of cards and sections |
| **Soft Black** | `#4A4A4A` | Default text |

Cards are white and rounded, with a thin Warm Gray border, on a Soft Cream page. Type is large, clear and high-contrast.

All colours and fonts live in `tailwind.config.ts` as named tokens. Never hard-code them in components.

## Stack

| Layer | Tool |
|---|---|
| Framework | Next.js 15 (App Router) + React 19 |
| Language | TypeScript — strict mode |
| Database | Supabase (PostgreSQL) + Supabase Auth |
| Auth | `@supabase/ssr` — email + password |
| Maps | Google Maps JavaScript API (service-area map, address pin) + Places / Geocoding |
| Email | Resend + React Email — transactional (request received, status changed) |
| ORM | Drizzle ORM |
| Migrations | `node-pg-migrate` (JS builder API) |
| Validation | Zod |
| HTTP envelope | `src/lib/api/` + `src/types/api.ts` |
| Server state | TanStack Query (`src/hooks`) |
| UI-only state | Zustand (`src/stores`) |
| Styling | Tailwind CSS |
| UI primitives | Radix UI |
| Testing | Vitest (service-area check, status stages, pricing, validators) |

> Supabase Realtime is not used in v1. The Request Status page refreshes on pull and on focus.

## Project Structure

The layout reads **frontend in `app/`, infra in `lib/`, persistence in `db/`**. Drizzle is not under `lib/`: it has its own top-level tree. Zod schemas live in `validators/`, never inside services or routes.

> **The tree below is a guide, not a contract.** Page names, route folders and component folders will change as the design settles. What stays fixed is the *layering*: `app` → `hooks` → `lib/api` → route handlers → `services` → `db`. Add, rename or merge pages freely inside that.

```
hender-til-deg/
├── public/
├── src/
│   ├── app/
│   │   ├── page.tsx                        Landing page (hero, map, services, form, footer)
│   │   ├── (auth)/                         Login, signup, auth actions (the only direct Supabase SDK use)
│   │   ├── (protected)/(app)/              Auth-guarded pages with the top navbar
│   │   │                                     e.g. profile, history, status; admin: services, status
│   │   └── api/                            All HTTP endpoints — thin: auth + Zod + delegate
│   │                                         e.g. auth, services, requests, users, addresses
│   ├── components/                         Shared UI; one subfolder per section/screen for its parts
│   ├── hooks/                              Client-side hooks (use-*.ts) — TanStack Query + small device hooks
│   ├── stores/                             Zustand stores — UI-only state ONLY (never API data)
│   ├── lib/                                Helpers + clients + infra config ONLY
│   │   ├── api/                            HTTP envelope (client.ts · response.ts)
│   │   ├── supabase/                       Browser, server, and middleware clients
│   │   ├── env.ts · query/ · resend/ · maps/ · utils.ts
│   │   └── service-area.ts · request-status.ts · pricing.ts   Pure, tested helpers
│   ├── services/                           Business logic + DB access (*.service.ts)
│   ├── emails/                             React Email templates
│   ├── validators/                         Zod schemas (*.validator.ts) — input source of truth
│   ├── types/                              api.ts (ApiResponse<T> envelope) · db.ts (Drizzle inferred types)
│   ├── db/                                 Drizzle ORM (NOT lib/): index.ts + schema/ (one file per table, relations.ts)
│   └── middleware → src/lib/supabase/proxy.ts  (see Auth Model)
├── db/
│   └── migrations/                         node-pg-migrate JS files (NOT under src/)
├── docs/                                   Product brief, schema reference, design notes (incl. mock-ups)
├── tools/
│   └── run-pg-migrate.mjs                  Migration runner (loads DIRECT_URL)
├── tailwind.config.ts
├── next.config.ts
└── proxy.ts                                Next.js 15 instrumentation proxy (not auth)
```

## Data Flow

App data goes one direction only — never skip a layer.

```
page / client component
  │  TanStack Query hook (src/hooks/use-<thing>.ts)
  ▼
api wrapper (src/lib/api/client.ts)        ← single source of HTTP from the browser
  │  ApiResponse<T> envelope
  ▼
route handler (src/app/api/**/route.ts)    ← thin: auth + Zod + delegate
  │                                          responds with apiSuccess / apiError
  ▼
service (src/services/<thing>.service.ts)  ← ALL business logic + DB access
  │
  ▼
db (src/db, Drizzle) / Supabase
```

The request form has one extra loop in the browser until it reaches the API:

```
form (name, address, instructions, service, extras) → request-form.store (draft, dirty flag)
  ▼
map pin picked (Google Maps, browser only) → latitude / longitude / formatted address
  ▼
use-requests mutation → api wrapper → POST /api/requests
  ▼
service checks: signed in · address in service area · service available · price snapshot · stage = initial_request
```

**Strict layer rules — no exceptions for app data:**

- **Client components NEVER import from `src/services`, `src/db`, or `src/lib/supabase/{client,proxy}`.** They reach the backend only through `src/hooks` → the api wrapper.
- **Server Components NEVER import from `src/services` or `src/db`.** They reach the backend only through `fetch('/api/...')` parsed as the `ApiResponse<T>` envelope. There is no Server-Component shortcut.
- **Route handlers stay thin:** authenticate (`createClient()` from `src/lib/supabase/server` + `auth.getUser()`), validate with Zod (`safeParse` — never `parse`), delegate to a service, respond with `apiSuccess` / `apiError` / `handleApiError` from `src/lib/api/response.ts`. No business logic, no DB queries, no direct Drizzle.
- **Services own ALL business logic and DB access.** They never touch `Request` / `Response` / `cookies`. They take plain typed inputs (including the authenticated `userId` and role) and scope every query to that user. Validation does not live here — services trust their inputs.
- **Auth exception:** `src/app/(auth)/actions.ts` calls the Supabase SDK directly to manage auth cookies. It is the only place outside `lib/supabase/` allowed to do so. **App data never uses the Supabase SDK directly.**
- **Service-area logic lives in `src/lib/service-area.ts` only, stage rules in `src/lib/request-status.ts`, price and amount maths in `src/lib/pricing.ts`.** All are pure and tested with no browser. Never hand-roll these elsewhere, and never hard-code the municipality list, the five stages or limits (text length, optional-detail length) outside their single config or validator.
- **The Google Maps key is a browser key, restricted by HTTP referrer and by API.** Maps code lives in `src/lib/maps/` and components only. A server-side Geocoding key, if used, stays server-only.
- **Personal data (names, addresses, phone numbers, request details) never goes into logs, query keys, analytics or email bodies.**

**State boundaries:**

- API data → TanStack Query (`src/hooks`). Each create request carries a client-generated `client_id`, so a retry after a dropped connection never creates the same request twice. Never mirror API data into `useState` or Zustand.
- UI-only state → Zustand (`src/stores`): the request form draft and dirty flag, the preselected service, the mobile menu, admin filters. Never API payloads.
- The progress bar is **derived** from the request's `stage`. It is never stored separately.
- Auth context for the current session → `useSessionUser` hook (TanStack Query, `staleTime: Infinity`).

## Schema Highlights

These invariants are enforced in the database and must be respected by application code:

- **`users.id` mirrors `auth.users.id`.** The row is created by trigger, not by the app. `role` is `customer` (default) or `admin`; only the service role can change it.
- **Stages are an enum.** `requests.stage` is one of `initial_request`, `request_received`, `provider_assigned`, `service_ongoing`, `service_finished`. New requests start at `initial_request`.
- **Stages move forward one step at a time.** A trigger rejects skipping or going back, and rejects `provider_assigned` or later without `provider_id`. Each change is written to `request_events`.
- **Price is a snapshot.** `requests.amount_nok_ore` is copied from the service when the request is created and never recalculated. Money is stored as integer øre.
- **Requests are never deleted.** There is no `deleted_at` on `requests`; history must stay complete.
- **Services are soft-deleted.** `services.deleted_at` hides a service from the catalogue; `is_available` pauses it. Existing requests keep pointing at it.
- **Service area is enforced.** `requests.municipality` must be one of `eidsvoll`, `ullensaker`, `hurdal` (check constraint).
- **Create is idempotent.** `client_id` is unique per user, so inserting the same request twice does nothing.
- **Addresses belong to a user.** A request stores a **copy** of the address, pin and instructions, so editing a saved address never rewrites history.
- **RLS:** a customer can read and write only their own `addresses`, `phone_numbers` and `payment_methods`, and read only their own `requests` and `request_events`. A customer can insert a request but cannot update its stage or price. Everyone can read available, non-deleted `services`. Admins can read all requests and update stage and provider, and can write `services`.

### Tables (v1)

| Table | Key columns |
|---|---|
| `users` | `id` (= auth id), `display_name`, `email`, `role` (`customer` \| `admin`), `created_at` |
| `services` | `id`, `name`, `description`, `how_provided`, `provided_from`, `delivered_by`, `bought_by`, `price_nok_ore`, `icon`, `is_available`, `position`, `created_at`, `deleted_at` |
| `requests` | `id`, `user_id`, `client_id`, `service_id`, `service_name` (copy), `full_name`, `phone`, `email`, `address_line`, `postal_code`, `municipality`, `lat`, `lng`, `instructions`, `extra_details`, `amount_nok_ore`, `stage`, `provider_id`, `created_at`, `updated_at` |
| `request_events` | `id`, `request_id`, `from_stage`, `to_stage`, `changed_by`, `created_at` |
| `addresses` | `id`, `user_id`, `label`, `address_line`, `postal_code`, `municipality`, `lat`, `lng`, `instructions`, `is_default`, `created_at`, `deleted_at` |
| `phone_numbers` | `id`, `user_id`, `number`, `label`, `is_default`, `created_at` |
| `payment_methods` | `id`, `user_id`, `label`, `kind`, `last_digits`, `is_default`, `created_at` |
| `providers` | `id`, `name`, `phone`, `active` |

## Setup

1. Install dependencies
   ```bash
   npm install
   ```

2. Copy `.env.example` to `.env` and fill in your Supabase credentials (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `DIRECT_URL`) and your Google Maps key (`NEXT_PUBLIC_GOOGLE_MAPS_API_KEY`). Add your Resend credentials (`RESEND_API_KEY`, `RESEND_FROM_EMAIL`) only if you need transactional email. Database routes still work without them.

3. Google Cloud: enable **Maps JavaScript API**, **Places API** and **Geocoding API**. Restrict the browser key to your site's referrers (`http://localhost:3000/*` for development) and to those APIs.

4. Apply the database migrations
   ```bash
   npm run db:migrate
   ```

5. Create the first admin: sign up normally, then set that user's `role` to `admin` with the service role (SQL console). There is no in-app way to become an admin.

6. Start the dev server
   ```bash
   npm run dev
   ```

App runs at [localhost:3000](http://localhost:3000).

**Testing on a phone (same Wi-Fi):**
1. `npm run dev`, then find the computer's address (`ipconfig` on Windows, `ip addr` on Linux, e.g. `192.168.68.109`).
2. On the phone open `http://<that address>:3000`.
3. `allowedDevOrigins` in `next.config.ts` already allows `192.168.x.x`. On another network, add its range there.
4. Add `http://<that address>:3000/*` to the Google Maps key's allowed referrers, and `http://<that address>:3000/**` to Supabase → Authentication → URL Configuration → Redirect URLs.
5. If the phone can't connect at all, allow Node.js through Windows Firewall on private networks.

## Migrations

Drizzle Kit is **not used**. Migrations are JS files in `db/migrations/` (project root — not under `src/`), applied via `node-pg-migrate` against `DIRECT_URL`. `src/db/` is the Drizzle source-of-truth only.

```bash
# Scaffold a new migration
npm run db:migrate:create -- <description>

# Apply pending migrations
npm run db:migrate

# Roll back the last migration
npm run db:migrate:down
```

- Never edit a migration file after it has been applied — write a new one.
- Keep `src/db/schema/<table>.ts` in sync with migration changes manually.
- RLS policies and triggers go in migration files using `pgm.sql()`.
- Runner script: `tools/run-pg-migrate.mjs` — loads `DIRECT_URL` from `.env`.

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start dev server on `0.0.0.0:3000` |
| `npm run build` | Production build |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Run TypeScript without emitting |
| `npm run test` | Vitest: service-area check, stages, pricing, validators |
| `npm run db:migrate` | Apply pending migrations |
| `npm run db:migrate:down` | Roll back the last migration |
| `npm run db:migrate:create -- <desc>` | Scaffold a new migration file |

## Auth Model

| Role | Account | Access |
|---|---|---|
| Guest | None | Landing page, service cards, map, login and signup. |
| Customer | Required | Everything a guest sees, plus: submit requests, and manage their own profile, history and request status. |
| Admin | Required (role set by the service role) | The same landing page, plus: manage services, view all requests and update their stage. |

- Customers sign in with **email + password**. Guests can browse the whole landing page; the form asks them to sign in or sign up when they submit, so every request can be tracked. *(Open question: see below.)*
- New users confirm their email before their first sign-in. The confirmation link is verified by `/api/auth/confirm`.
- `src/lib/supabase/proxy.ts` is the auth enforcement layer. It refreshes the session on every request and redirects unauthenticated users away from `/profile`, `/history` and `/status`, and non-admins away from admin routes. Signed-in users who open `/login` are sent to the landing page.
- `(protected)/layout.tsx` is a pure passthrough — do not add auth checks here.
- In API routes, authenticate with `createClient()` from `src/lib/supabase/server` + `auth.getUser()`. Pass the resolved `userId` and `role` to the service. The service scopes every query to that `userId`; admin-only services check the role.
- RLS enforces authorization at the DB level as a second line. Do not re-implement access checks in services beyond the role check, but do pass `userId` in so the service can scope its queries.
- The admin request queue is the one place where a service reads other users' rows, and only for `role = 'admin'`.

## UI Priorities

- **The top navbar is on every page.** Deep navy, logo on the left, anchor links in the middle, sign in / profile on the right. On phones the links collapse into a Menu button.
- The mock-ups are a **desktop layout**, so use them as a starting point, not a spec. On phones the sections stack into one column. Tailwind: base styles are the stacked layout, `md:` / `lg:` add the wider layouts.
- **Large text and large tap targets.** Many customers are elderly: minimum 18px body text, 44px touch targets, strong contrast. Check Warm Orange on white and Soft Cream on Deep Navy against WCAG AA.
- Colour is never the only signal. Each stage on the progress bar has a **label and icon**, not just a filled colour.
- Plain words on screen: "Request this service", "Where should we come?", "Your requests". Stage names are shown exactly as in the table above. The API and database keep `snake_case` names.
- The submit button is always Warm Orange, and nothing else on the page competes with it.
- Avoid hover-only interactions — use tap/press states.
- Respect `prefers-reduced-motion`. The progress bar still shows the stage without animation.

## Development Budget

The site needs only two paid or keyed services:
- **Google Maps** API keys (Maps JavaScript, Places, Geocoding).
- **The database** (Supabase).

Everything else uses free tiers or is deferred (see the roadmap). This is why v1 takes **no online payments**.

## Open Questions

These were not settled in the brief and need an owner's decision before they are built:
1. **Guest requests.** Must a customer be signed in to submit the form? This README assumes yes, so status and history always work.
2. **Declined requests.** Stage 2 says a request is "to be approved", but the five stages have no "declined" or "cancelled" outcome. Proposed: add a sixth, terminal state `declined`, shown calmly with a reason.
3. **Payment.** The profile lists payment methods, but the budget has no payment provider. v1 stores labels only; confirm if "pay on delivery / invoice" is the plan.
4. **Providers.** Are providers staff who log in (a third role), or only names the admin picks from a list? v1 assumes the latter.
5. **Budget note.** The Development Budget text in the brief was cut off after "the database for the…". Confirm nothing else was meant to be listed.

## Roadmap (not in v1)

- Customer and provider **accounts for providers** with their own job list.
- **Online payment** (for example Vipps) and receipts.
- More municipalities beyond Eidsvoll, Ullensaker and Hurdal.
- **Recurring services** (weekly cleaning, regular shopping).
- Family members who can request on behalf of a relative.
- SMS and email reminders and status notifications.
- Realtime status updates.
- Ratings or a short note after a finished service.
- A Norwegian / English language switch (Norwegian first).

## Authoritative Source

For full project rules (data flow, schema invariants, migration rules, what-not-to-do), see [CLAUDE.md](./CLAUDE.md). It is the single source of truth. The README points to it for anything that could drift.

## References

- Authoritative project rules: [CLAUDE.md](./CLAUDE.md)
- Agent entry point: [AGENTS.md](./AGENTS.md) (defers to CLAUDE.md)
- Product brief: [`docs/hender-til-deg-product-brief.md`](./docs/hender-til-deg-product-brief.md)
- Schema reference: [`docs/hender-til-deg-schema.md`](./docs/hender-til-deg-schema.md)
- Design mock-ups (logo, navigation bar, footer, hero, map, services, form, profile, history, status): `docs/`
