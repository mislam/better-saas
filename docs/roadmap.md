# Roadmap

> **M#** = engineering milestone. Shipped: [`CHANGELOG.md`](../CHANGELOG.md). Stack, layout, and database: [`engineering.md`](engineering.md).

**Tracking:** Open work lives in **Now** / **Upcoming** / **Later** below; **Shipped** lives in [`CHANGELOG.md`](../CHANGELOG.md) only. Other docs must not name the active milestone — link here or to the changelog instead.

One milestone per PR; do not ship work past **Now** while that milestone is open.

## Starter

This repo stays a generic shell. Product name and onboarding questions stay in [`src/lib/app.ts`](../src/lib/app.ts). Do not add organizations, teams, API keys, file storage, notifications, extra OAuth providers, or dashboard product features. Optional integrations stay hidden when their env vars are unset, same as Google sign-in. Schema changes until the last milestone use `bun db:push`.

**Already in the tree.** [`CHANGELOG.md`](../CHANGELOG.md) stops at M3. The tree also has optional Google, email, rate limits, mandatory onboarding, and the `/admin` gate. Do not rebuild those. The next milestone is M4.

**Build order:** M4, M5, M6, M7, M8. Only **Now** is in progress. On ship, move the next **Upcoming** milestone here without rewriting it.

## Now

### M4 — App shell

No schema. Signed-in pages are only [`(app)/+layout.server.ts`](<../src/routes/(app)/+layout.server.ts>) plus a placeholder dashboard. Do not reuse the marketing header. Marketing keeps its top bar. The app does not: Cursor, Lovable, and the OpenAI dashboard put navigation in a full-height sidebar and start the page at the top of the main column. No app-wide top bar, command palette, breadcrumbs, sidebar search, workspace switcher, or icon-only rail.

- [ ] The sidebar is full height. Top: the app name from [`src/lib/app.ts`](../src/lib/app.ts). Then a short nav, icon plus label, with a quiet highlight on the active item. The only item is Dashboard (`/dashboard`). Bottom: the user block, pinned to the corner — name, email, and a menu for appearance (light, dark, or system) and sign out. Use the existing theme module. Do not add a second theme system.
- [ ] The main column is the page. The page title is the first content, left-aligned, with room beside it for that page's own actions. No bar above the title.
- [ ] Below `lg`, the same sidebar opens in the existing left `Sheet`. The control sits on the page title row, not in a sticky header.
- [ ] The sidebar uses a muted surface; the page uses the background. Content goes to the content width, not the marketing reading measure, and skips marketing section padding. Semantic colors only ([`ui.md`](ui.md)). App copy uses `Text` variant `body` (16px). `lead` (18px) is only the marketing hero line. Reuse `Button`.
- [ ] The dashboard stays a placeholder: a title, the signed-in name, and one line that says this is where the product UI goes. No product features.
- [ ] Keep the current `(app)` load: a session is required, and a non-admin still redirects to `/onboarding` until onboarding is complete.
- [ ] Do not add settings, billing, or admin screens in this milestone.

## Upcoming

### M5 — Settings

User-level pages that will grow live under `/settings`, not `/account`.

GitHub uses `/settings/...`. Linear uses `/settings/account/...` only to separate a person from a workspace. Vercel uses `/account` for the person and `/:team/settings` for the team. This starter has no workspaces, and more sections are coming (billing next, others later). `/settings` is the parent. `/settings` redirects to `/settings/profile`. Do not also create `/account`. When organizations are added later, those settings belong on an org path; user settings stay at `/settings`. Settings sections are a horizontal tab row under the page title, in the content, the way OpenAI project settings does. They are not a second sidebar and not a top bar. The primary sidebar stays short.

- [ ] `/settings/profile` edits the display name. Save it with Better Auth `updateUser`. If `user.profile` has a `name` answer, update that key in the same save so it stays aligned with [`save.ts`](../src/lib/server/onboarding/save.ts). No second name store.
- [ ] `/settings/security` changes the password only when the account has one. Ask for the current password and a new password checked with `unmetPasswordRules` in [`password.ts`](../src/lib/auth/password.ts). Hide the form when there is no password.
- [ ] On that same page, when Google env vars are set, show link state and allow link and unlink through Better Auth. No other provider.
- [ ] Delete account on that page: the user types their email, Better Auth deletes the user, the session ends, and the app redirects home. No soft delete.
- [ ] Limit password change and delete with the existing consume helper ([`consume.ts`](../src/lib/server/rate-limit/consume.ts)): new keys and windows, not a new table.
- [ ] Add Settings to the sidebar nav and to the user menu at the bottom of the sidebar. Under the settings title, the tab row lists Profile and Security only. Billing is the next milestone.
- [ ] Tests cover name sync, a rejected weak password, a failed delete confirmation, and the rate limit.

### M6 — Billing

One subscription per user. No seats, coupons, usage meters, or app-coded trials. The schema change uses `bun db:push`, not a migration file.

Hosted Stripe, not an in-app card form. [Stripe Checkout](https://docs.stripe.com/payments/checkout) recommends the full-page hosted UI as the low-maintenance path: the app creates a Checkout Session and redirects to `session.url`. Card data stays on Stripe. The [Customer Portal](https://docs.stripe.com/customer-management/integrate-customer-portal) is the same idea for updating a card, invoices, and cancellation: create a portal session and redirect to its URL. Embedded Checkout is an on-domain option a fork can switch to later; do not mount it here.

- [ ] Stripe stays off unless `STRIPE_SECRET_KEY` is set. Then there is no billing UI and no Stripe client. Name the webhook secret and price ids in [`.env.example`](../.env.example) only.
- [ ] Plans live in [`src/lib/app.ts`](../src/lib/app.ts): a display name plus an env-backed Stripe price id. An empty list hides billing.
- [ ] Store the Stripe customer id, subscription status, and price id. New module `src/lib/server/billing/`.
- [ ] `/settings/billing` is in the settings section nav. One button redirects to hosted Checkout. Another redirects to the Customer Portal when a customer already exists. Success and cancel URLs return to `/settings/billing`. The redirect is not proof of payment.
- [ ] The webhook route verifies the Stripe signature and only updates the stored status. A bad signature is rejected.
- [ ] Export a status read other routes can call. Do not gate the dashboard on it.
- [ ] Checkout and Customer Portal actions refuse an impersonated session. M7 is what sets that session; until then the refusal never trips. An admin must not start checkout or open the portal as the user.
- [ ] Tests use fixtures: a bad signature is rejected, a subscription event updates status, and the UI is hidden when Stripe is unconfigured.
- [ ] Add a short Billing section to [`engineering.md`](engineering.md) for the module and env names.

### M7 — Admin

Depends on M6 only for an optional status column. The schema change uses `bun db:push`.

Impersonation is a real Better Auth session, not a read-only preview. Use the [admin plugin](https://www.better-auth.com/docs/plugins/admin): `impersonateUser` and `stopImpersonating`. Keep the existing `user.role` values `user` and `admin` ([`user-role.ts`](../src/lib/server/auth/user-role.ts)). Do not add a second role system. After adding the plugin, run `bun auth:schema` and `bun db:push`. The plugin adds ban fields and `impersonatedBy`. Do not build ban, create-user, or set-password UI. The existing `customSyntheticUser` in [`src/lib/server/auth/index.ts`](../src/lib/server/auth/index.ts) must include the plugin fields the docs require, or sign-up enumeration breaks.

- [ ] `/admin` lists users: email, name, role, created, and billing status when that row exists (blank when billing is off). Cap the page at 50 and accept an email search query.
- [ ] An admin may set another user's role to `user` or `admin` through the existing role field. They cannot change their own role. No admin delete.
- [ ] Each non-admin row can impersonate. The plugin default applies: an admin cannot impersonate another admin. Impersonation lands in `(app)` as that user.
- [ ] When `session.impersonatedBy` is set, the sidebar user block says who is being viewed and offers Stop. Stop restores the admin session and returns to `/admin`. Do not add a top bar for this.
- [ ] While that session is impersonated, block account delete and the billing redirects from M6.
- [ ] Non-admins still get 404 via `requireAdmin`.
- [ ] Tests cover 404, search, refusing to change your own role, the sidebar impersonation state, and stop returning to `/admin`.

### M8 — Migrations

Last, after billing and the admin plugin have finished changing the schema. Until then, `db:push` stays the workflow. [`README.md`](../README.md) already lists `db:push`, `db:generate`, and `db:migrate`. The repo has no migration files.

This is the baseline a fork applies. It is not optional once someone deploys with real data. Further schema changes after this milestone use `bun db:generate` and `bun db:migrate`.

- [ ] Commit one Drizzle migration that matches the finished schema ([`schema.ts`](../src/lib/server/db/schema.ts) and the auth schema). No new tables in this milestone.
- [ ] `bun db:migrate` applies it on an empty database. Do not require a reset of databases that were already pushed during starter development.
- [ ] Record that rule in the Database section of [`engineering.md`](engineering.md). Link from [`README.md`](../README.md) instead of restating it.

## Later

Not milestones. Do not start these while M4–M8 are open:

- Organizations, invites, and org-scoped settings or billing
- Change email, two-factor, and a session list with revoke
- API keys and outbound webhooks
- File storage and avatars
- In-app notifications
- More OAuth providers
- Embedded Stripe Checkout, seats, coupons, and usage meters
- Product features on the dashboard
