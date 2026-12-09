# Engineering

> **M#** = engineering milestone. Shipped: [`CHANGELOG.md`](../CHANGELOG.md). Active work: [`roadmap.md` — Now](roadmap.md#now).

What this repo is: [`README.md`](../README.md). Setup, commands, hooks, and CI live there.

## Stack

- **App:** Svelte 5 (runes), SvelteKit, TypeScript, Tailwind CSS 4, Vite, shadcn-svelte (Nova, Stone tokens), Inter via Fontsource. UI: [`ui.md`](ui.md)
- **Database:** PostgreSQL 18 in Docker locally, [Neon](https://neon.tech/) in production; Drizzle ORM; `@neondatabase/serverless` **Pool** (`drizzle-orm/neon-serverless`)
- **Auth:** [Better Auth](https://www.better-auth.com/) with the Drizzle adapter (email and password; optional Google via `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET`). Credential sign-in requires a verified email
- **Email:** [Mailpit](https://mailpit.axllent.org/) over SMTP in local Docker, [Resend](https://resend.com/) in production
- **Deploy:** `@sveltejs/adapter-vercel`. [`vercel.json`](../vercel.json) deploys the `main` branch only
- **Tooling:** Bun, ESLint (simple-import-sort, Tailwind canonical class names), Prettier, Vitest, Playwright (component tests), Husky, lint-staged, commitlint
- **CI:** GitHub Actions — [`README.md` — CI](../README.md#ci)

## Layout

| Path                         | Role                                                                                                                                                             |
| ---------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/routes/`                | SvelteKit routes. `(marketing)`, `(auth)`, `(app)` groups. `admin/` is `/admin` and uses the same app shell. Samples in `demo/ui/` return 404 outside `vite dev` |
| `src/routes/onboarding/`     | Mandatory questions before `(app)`. Outside `(auth)`.                                                                                                            |
| `src/lib/index.ts`           | `#lib` entry. Feature modules live in the folders below                                                                                                          |
| `src/lib/app.ts`             | Product facts that ship with the code, including the display name and onboarding questions                                                                       |
| `src/lib/onboarding/`        | Reads the questions in `app.ts`: stored keys, validation, completion, and the account name                                                                       |
| `src/lib/auth/`              | Client auth helpers: email check, password rules, display name, webmail links                                                                                    |
| `src/lib/marketing/`         | Marketing helpers, including account links                                                                                                                       |
| `src/lib/components/`        | Layout, theme, and UI. `cn` is [`components/ui/utils.ts`](../src/lib/components/ui/utils.ts)                                                                     |
| `src/routes/layout.css`      | Tailwind, Stone theme tokens, Inter                                                                                                                              |
| `src/lib/server/auth/`       | Better Auth instance, access checks, and credential helpers. Client code does not import this                                                                    |
| `src/lib/server/onboarding/` | Saves answers on `user.profile` and copies the account name                                                                                                      |
| `src/lib/server/email/`      | `sendEmail`, templates, and Resend vs SMTP choice                                                                                                                |
| `src/lib/server/rate-limit/` | Shared fixed-window consume. Callers pass keys and windows. Counters live in `rate_limit`                                                                        |
| `src/lib/server/db/`         | Drizzle client, Neon websocket config, app schema and generated auth schema                                                                                      |
| `src/hooks.server.ts`        | Loads the session and sets `event.locals.user` / `event.locals.session`                                                                                          |
| `src/app.d.ts`               | `App.Locals` for that user and session                                                                                                                           |
| `src/env.ts`                 | Private env (`DATABASE_URL`, `APP_URL`, `BETTER_AUTH_SECRET`, `EMAIL_FROM`, Resend, SMTP)                                                                        |
| `compose.yaml`               | Postgres 18, the Neon proxy (`4444`), and Mailpit (`1025` SMTP, `8025` UI)                                                                                       |
| `drizzle.config.ts`          | Drizzle Kit. Connects with TCP using `DATABASE_URL`                                                                                                              |
| `vite.config.ts`             | Tailwind, SvelteKit, Vercel adapter, Vitest (browser + node)                                                                                                     |
| `docker/neon-proxy/`         | Local Neon proxy image                                                                                                                                           |

File names: [`.cursor/rules/conventions.mdc`](../.cursor/rules/conventions.mdc) ([Paths and file names](../.cursor/rules/conventions.mdc#paths-and-file-names)).

## Database

Local dev uses the same Neon serverless driver as production. Postgres and the [Neon proxy](https://neon.com/guides/local-development-with-neon) run in Docker (`bun dev:up`). The app connects with a **Pool** so `db.transaction()` works. `neon-http` cannot run interactive transactions in Drizzle.

```mermaid
flowchart LR
  App["App<br/>(neon-serverless Pool)"] -->|WebSocket :4444| Proxy["Neon proxy"]
  Proxy --> DB[(Postgres :5432)]
  Kit["Drizzle Kit"] -->|TCP| DB
```

[`src/lib/server/db/index.ts`](../src/lib/server/db/index.ts) builds the Pool. [`src/lib/server/db/neon-config.ts`](../src/lib/server/db/neon-config.ts) sends that Pool through the local proxy when `DATABASE_URL` uses host `db.localtest.me` (WebSocket `:4444`). A `localhost` or `127.0.0.1` URL throws. Drizzle Kit and `bun db:studio` use TCP on port `5432` (`pg`), not the proxy.

Commands: [`README.md` — Database](../README.md#database).

Schema lives in [`src/lib/server/db/schema.ts`](../src/lib/server/db/schema.ts), which re-exports [`auth.schema.ts`](../src/lib/server/db/auth.schema.ts). After changing [`src/lib/server/auth/index.ts`](../src/lib/server/auth/index.ts), run `bun auth:schema`, then `bun db:push`.

## Auth

Better Auth is configured in [`src/lib/server/auth/index.ts`](../src/lib/server/auth/index.ts). [`src/hooks.server.ts`](../src/hooks.server.ts) attaches the session to `locals`. `APP_URL` must match the origin in the browser (cookies and CSRF). Generate `BETTER_AUTH_SECRET` with `bun auth:secret --write`. Names and comments: [`.env.example`](../.env.example).

Email and password sign-in requires a verified address (`emailAndPassword.requireEmailVerification`). That gate does not apply to social sign-in; each OAuth provider can opt in to its own `requireEmailVerification` later. Sign-up, password reset, and an unverified credential sign-in call [`sendEmail`](../src/lib/server/email/send-email.ts) without awaiting it. That function passes the send to `waitUntil` from `@vercel/functions` so the Vercel function stays alive until delivery finishes. That sign-in sends at most one verification email per address per hour; a later attempt in that hour still blocks sign-in and sends nothing. A repeat sign-up for an existing address does not. `RESEND_API_KEY` selects Resend; otherwise `SMTP_HOST` selects SMTP (Mailpit on `localhost:1025` locally). Local inbox: [README.md — Email](../README.md#email).

Sign-in is `/login`, sign-up is `/signup`, and password reset is `/forgot-password` then `/reset-password`. Verification lands on `/verified`. Both credential pages share one email-first form: email and Continue, then password. Continue only validates the email format on the client; sign-in does not reveal whether an address is registered (failed credential sign-in uses a generic message). Sign-up does not probe on Continue. If sign-up is submitted for an address that already has an account, the server tries sign-in with the same password (success sends the user to the app; unverified + correct password follows the same verify-first path as log in; wrong password returns the same check-inbox success shape without sending mail). The page does not say whether the address is registered, and it does not treat `@gmail.com` differently from any other domain. When that account has Google linked and no password, the server emails a prompt to continue with Google, at most once per address per day. A later sign-up or resend for that address still returns the same success response and sends nothing. Resend sends a verification email for an unverified account, and otherwise returns that same success response. Sign-up does not ask for a display name; the server sets `user.name` from the email local part until mandatory onboarding collects it (same path after email verification or future social sign-in). Google sign-in appears on `/login` and `/signup` when both Google env vars are set (OAuth callback: `{APP_URL}/api/auth/callback/google`). Other social providers are not wired yet. Mandatory onboarding is `/onboarding`. `user.profile` is a JSON additional field (`input: false`) that stores the answers. Email fields use the same Zod `z.email()` check Better Auth runs on sign-in and sign-up, including on Continue before the password step. Password length matches Better Auth via `emailAndPassword.minPasswordLength` and `AUTH_MIN_PASSWORD_LENGTH` in [`src/lib/auth/password.ts`](../src/lib/auth/password.ts). Sign-up and reset also require upper and lowercase letters and a number; Better Auth only enforces length unless you add a plugin. The checklist shows every rule and marks the ones that pass. [`src/lib/server/auth/access.ts`](../src/lib/server/auth/access.ts) sends an admin to `/admin`. Any other signed-in visitor goes to `/onboarding` until `user.profile` holds every required answer from [`src/lib/app.ts`](../src/lib/app.ts), then to `/home`. Routes in `(app)` require a session, and a non-admin must finish onboarding first. `/admin` returns 404 for anyone else. New accounts get `user`. Sign-up cannot set `role`. Set `user.role` to `admin` in the database after that account exists. Sign-up, sign-in, verification resend, and password-reset requests are limited per normalized email and per client ([Rate limits](#rate-limits)). A limited response does not reveal whether the address exists.

## Rate limits

One consume implementation lives in [`src/lib/server/rate-limit/consume.ts`](../src/lib/server/rate-limit/consume.ts). A caller names its keys and passes a window and max per key. Counters are rows in `rate_limit`. A request is allowed only when no key it consumes is already at its max. A new limit is a new caller with its own keys and windows. It does not add another table, another consume function, or app-wide IP middleware.

Auth is the only caller for sign-in flows. [`src/lib/server/auth/rate-limit.ts`](../src/lib/server/auth/rate-limit.ts) holds the windows for sign-up, sign-in, verification resend, password reset, the Google-only sign-up notice (one email per address per day), and an unverified sign-in (one verification email per address per hour). Settings uses [`src/lib/server/settings/rate-limit.ts`](../src/lib/server/settings/rate-limit.ts) for password change.

## Billing

Optional Stripe subscriptions. Nothing runs until `STRIPE_SECRET_KEY` is set and at least one plan in [`src/lib/app.ts`](../src/lib/app.ts) has its price env var set (named in [`.env.example`](../.env.example)). [`src/lib/server/billing/`](../src/lib/server/billing/) creates hosted [Checkout](https://docs.stripe.com/payments/checkout) and [Customer Portal](https://docs.stripe.com/customer-management/integrate-customer-portal) sessions and stores subscription fields on `user_billing`. Verified webhooks at `/api/stripe/webhook` update that row. Opening Settings → Billing also refreshes it from Stripe when a customer id is stored. The Checkout return URL is not proof of payment. Other routes read status through `readBillingStatus`. A platform admin does not get Settings → Billing on their own session. While impersonating, that page is the viewed user's subscription, and checkout and portal actions still refuse the session (`session.impersonatedBy`). Local webhooks: [`README.md` — Billing](../README.md#billing).

## Tests

`bun run test` runs Vitest (`bun test:unit`). Component files (`src/**/*.svelte.{test,spec}.ts`) use Playwright Chromium. Other `*.{test,spec}.ts` files run in Node. Install the browser once: `bunx playwright install chromium` ([`README.md` — Setup](../README.md#setup)).
