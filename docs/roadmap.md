# Roadmap

> **M#** = engineering milestone. Shipped: [`CHANGELOG.md`](../CHANGELOG.md). Stack, layout, and database: [`engineering.md`](engineering.md).

**Tracking:** Open work lives in **Now** / **Upcoming** / **Later** below; **Shipped** lives in [`CHANGELOG.md`](../CHANGELOG.md) only. Other docs must not name the active milestone — link here or to the changelog instead.

One milestone per PR; do not ship work past **Now** while that milestone is open.

## Starter

This repo stays a generic shell. Product name and onboarding questions stay in [`src/lib/app.ts`](../src/lib/app.ts). Do not add organizations, teams, API keys, file storage, notifications, extra OAuth providers, or dashboard product features. Optional integrations stay hidden when their env vars are unset, same as Google sign-in. Schema changes until the last milestone use `bun db:push`.

**Already in the tree.** [`CHANGELOG.md`](../CHANGELOG.md) stops at M6. The tree also has optional Google, email, rate limits, mandatory onboarding, the `/admin` gate, the app shell (`/home` and `/admin`), and optional Stripe billing. Do not rebuild those. Self-service account deletion is out of scope for this starter.

**Build order:** M5, M6, M7, M8, M9. Only **Now** is in progress. On ship, move the next **Upcoming** milestone here without rewriting it.

## Now

### M7 — Admin

The `/admin` placeholder already uses the app shell. An admin's Home item points there. This milestone replaces the placeholder. Depends on M6 only for an optional billing status column. No Better Auth admin plugin yet; no `bun auth:schema` or schema change for this milestone.

Keep the existing `user.role` values `user` and `admin` ([`user-role.ts`](../src/lib/server/auth/user-role.ts)). Promoting admins stays database-only; do not build role-change UI.

- [ ] `/admin` lists users: email, name, role, created, and billing status when that row exists (blank when billing is off). Cap the page at 50 and accept an email search query. Rows open a user detail page.
- [ ] User detail shows the same fields read-only. No impersonate control on the list or detail yet.
- [ ] Non-admins still get 404 via `requireAdmin`.
- [ ] Tests cover 404, search, and the detail page.

## Upcoming

### M8 — Impersonation

Depends on M7 for the user detail page. Impersonation is a real Better Auth session, not a read-only preview. Use the [admin plugin](https://www.better-auth.com/docs/plugins/admin): `impersonateUser` and `stopImpersonating`. Do not add a second role system. After adding the plugin, run `bun auth:schema` and `bun db:push`. The plugin adds ban fields and `impersonatedBy`. Do not build ban, create-user, or set-password UI. The existing `customSyntheticUser` in [`src/lib/server/auth/index.ts`](../src/lib/server/auth/index.ts) must include the plugin fields the docs require, or sign-up enumeration breaks.

- [ ] User detail gets Impersonate for non-admins only. The list still has no impersonate control. The plugin default applies: an admin cannot impersonate another admin. Impersonation lands in `(app)` as that user.
- [ ] When `session.impersonatedBy` is set, the sidebar user block says who is being viewed and offers Stop. Stop restores the admin session and returns to `/admin`. Do not add a top bar for this.
- [ ] While that session is impersonated, block account delete and the billing redirects from M6.
- [ ] Tests cover the sidebar impersonation state, impersonate from detail, and stop returning to `/admin`.

### M9 — Migrations

Last, after billing and the admin plugin have finished changing the schema. Until then, `db:push` stays the workflow. [`README.md`](../README.md) already lists `db:push`, `db:generate`, and `db:migrate`. The repo has no migration files.

This is the baseline a fork applies. It is not optional once someone deploys with real data. Further schema changes after this milestone use `bun db:generate` and `bun db:migrate`.

- [ ] Commit one Drizzle migration that matches the finished schema ([`schema.ts`](../src/lib/server/db/schema.ts) and the auth schema). No new tables in this milestone.
- [ ] `bun db:migrate` applies it on an empty database. Do not require a reset of databases that were already pushed during starter development.
- [ ] Record that rule in the Database section of [`engineering.md`](engineering.md). Link from [`README.md`](../README.md) instead of restating it.

## Later

Not milestones. Do not start these while M7–M9 are open:

- Organizations, invites, and org-scoped settings or billing
- Change email, two-factor, and a session list with revoke
- API keys and outbound webhooks
- File storage and avatars
- In-app notifications
- More OAuth providers
- Embedded Stripe Checkout, seats, coupons, and usage meters
- Product features on the dashboard
