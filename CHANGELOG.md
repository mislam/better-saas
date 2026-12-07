# Changelog

**M#** = engineering milestone ([`docs/roadmap.md`](docs/roadmap.md), [`docs/engineering.md`](docs/engineering.md)).

## Shipped

### M4 — App shell

- Full-height sidebar: app name and Dashboard. An admin's Dashboard is `/admin`
- User row shows an initial and the name. The menu has email, appearance, and sign out
- Main column is a card panel. The page title is the first content, with room for that page's actions
- Below `lg`, the same sidebar opens in a sheet from the title row
- Sidebar and dropdown rows match: 32px tall, 16px type
- Dashboard and admin stay placeholders. Admin still returns 404 for anyone else
- No settings or billing

### M3 — Auth rate limits

- Limit sign-up, sign-in, verification resend, and password reset by address and client

### M2 — Route groups and access

- Marketing, auth, and customer routes use layout groups. Platform admin lives at `/admin`
- Sign-in and sign-up are email-first. A failed sign-in does not reveal whether the address is registered
- Duplicate sign-up signs in when the password matches. Otherwise it shows the same check-inbox screen and does not email the account
- Sign-up and reset require a longer password with mixed case and a number
- Customer routes require a session. `/admin` returns 404 for anyone else
- New accounts get the customer role. Sign-up cannot set it. A platform admin is set with `user.role` in the database

### M1 — Marketing and auth layout

- shadcn-svelte (Stone) with semantic tokens, Inter, and light/dark via mode-watcher
- Layout shells, type roles, and button pill for marketing and auth
- Sample pages under `/demo/ui` (foundations, marketing, login)
- UI doc linked from engineering
