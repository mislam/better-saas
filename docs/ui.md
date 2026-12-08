# UI

Stack and file layout: [`engineering.md`](engineering.md). Active work: [`roadmap.md` — Now](roadmap.md#now).

UI components come from shadcn-svelte (Nova style, Stone color tokens) under `src/lib/components/ui`. Light/dark preference and FOUC init live under `src/lib/components/theme/` (tokens stay in `layout.css`). Imports use `#lib`, including the aliases in [`components.json`](../components.json), so a newly added component matches the rest of the app.

## Theme

Colors live in [`src/routes/layout.css`](../src/routes/layout.css) as `:root` and `.dark` variables. [`src/lib/components/theme/`](../src/lib/components/theme/) puts `dark` on `<html>` and stores the user’s choice (`light`, `dark`, or `system`) in `localStorage` under the key `appearance`. Until someone picks light or dark, the choice follows the system. A one-line blocking script in [`src/app.html`](../src/app.html) applies that class before paint (kept in sync with `createInitialAppearanceScript()` in tests); runtime sync starts from [`+layout.svelte`](../src/routes/+layout.svelte) via `startAppearanceSync()`. The signed-in account menu switches appearance with [`appearance-strip.svelte`](../src/lib/components/theme/appearance-strip.svelte): system, light, and dark in one horizontal row (32px tall, slightly shorter than menu rows); the active choice uses a sliding indicator.

Feature pages use semantic utilities only:

- Surfaces: `bg-background`, `bg-card`, `bg-muted`, `bg-primary`, `bg-surface-muted`, `bg-surface-brand`, `bg-sidebar`, `bg-sidebar-accent`, `bg-popover-accent`
- Text: `text-foreground`, `text-muted-foreground`, `text-primary-foreground`, `text-sidebar-foreground`
- Status (icons and emphasis): `text-destructive`, `text-success`, `text-info` — [`layout.css`](../src/routes/layout.css) defines the tokens for light and dark
- Lines: `border-border`

Do not use `bg-white`, `bg-stone-*`, `text-gray-*`, or `dark:` in routes or feature components. Those classes skip the theme. shadcn components may include `dark:` internally; leave that in the component.

`--surface-muted` follows `--muted`. `--surface-brand` is the Stone panel behind marketing heroes and the login brand column: Stone 200 in light, Stone 900 in dark. The signed-in app sits on `--sidebar`; the page is a `--card` panel one step lighter. Hover, the current route, and an open sidebar menu use `--sidebar-accent`, one step darker than `--sidebar`. Dropdown rows use `--popover-accent`, one step darker than the popover, and match the sidebar row: 36px tall, 14px type, `rounded-lg`, and `px-2`. Keep those steps about the same size in light and dark. Light surfaces are off-white, not pure white. The user initial uses `bg-primary` and `text-primary-foreground`.

## Breakpoints and widths

Tailwind defaults, mobile first: `sm` 640, `md` 768, `lg` 1024, `xl` 1280, `2xl` 1536.

| Token               | Value | Use                                                                                                         |
| ------------------- | ----- | ----------------------------------------------------------------------------------------------------------- |
| `--width-content`   | 80rem | [`site-container.svelte`](../src/lib/components/layout/site-container.svelte) via `max-w-(--width-content)` |
| `--width-reading`   | 42rem | Display and lead measure                                                                                    |
| `--width-auth`      | 25rem | Auth form column (single-column layout)                                                                     |
| `--width-auth-form` | 23rem | Auth form column from `lg`, inside the split layout                                                         |

Page gutters are `px-4 sm:px-6 lg:px-8` on the site container. Section padding is `py-16 md:py-20 lg:py-24`. The hero uses `pt-8 pb-16 md:pt-12 md:pb-20`.

The login brand column is hidden below `lg` and shown as the second half of a two-column grid from `lg` up.

## Type

Inter is self-hosted from `@fontsource-variable/inter`. Copy these class strings from the tables below. Use the element that fits the line (`h1`, `h2`, `p`, `span`). Do not add other font sizes, `text-gray-*`, or `font-light`. Color stays semantic: `text-foreground`, `text-muted-foreground`, `text-destructive`.

**Marketing, auth, legal, and standalone error pages**

| Role          | Size                                 | Classes                                                                               |
| ------------- | ------------------------------------ | ------------------------------------------------------------------------------------- |
| Hero title    | 30px, 36px from `md`, 48px from `lg` | `text-3xl leading-[1.1] font-semibold tracking-tight md:text-4xl lg:text-5xl` on `h1` |
| Section title | 24px                                 | `text-2xl font-semibold tracking-tight` on `h2`                                       |
| Lead          | 18px                                 | `text-lg leading-relaxed text-muted-foreground` on `p`                                |
| Body          | 16px                                 | `text-base leading-normal` on `p`                                                     |
| Supporting    | 14px                                 | `text-sm text-muted-foreground` on `p`                                                |
| Eyebrow       | 12px                                 | `text-xs font-medium tracking-wide text-muted-foreground uppercase` on `p`            |
| Footnote      | 11px                                 | `text-[0.6875rem] leading-snug text-muted-foreground` on `p`                          |

**Signed-in app**

| Role            | Size | Classes                                                                                                                                    |
| --------------- | ---- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| Short emphasis  | 20px | `text-xl font-semibold tracking-tight` on `h1` (page title) or `p` (metrics add `tabular-nums`)                                            |
| Copy and chrome | 14px | `text-sm leading-normal` on `p` or `text-sm` on sidebar rows and menu lines; add `text-muted-foreground` or `text-destructive` when needed |

## Buttons

[`button.svelte`](../src/lib/components/ui/button/button.svelte): default and icon buttons are 36px. `size="lg"` is 44px. Inputs and [`select.svelte`](../src/lib/components/ui/select/select.svelte) match: 36px, or 44px with `size="lg"`. The select chevron is part of that component. `pill` sets a full radius inside the component. Call sites do not add `rounded-full`.

Nav actions stay at 36px, including the primary one. A standalone marketing action uses `size="lg"`. Auth forms use `size="lg"` with the default corner radius (`rounded-lg`), same as inputs—not `pill`. A field beside a 36px button stays at 36px.

### Icons in buttons

**UI icons:** [`@lucide/svelte`](https://lucide.dev/) (see [`components.json`](../components.json)). Import per icon, e.g. `import MenuIcon from "@lucide/svelte/icons/menu"`. Use alone inside `size="icon"` buttons, or beside label text.

**Left / right beside label:** wrap the icon in [`ButtonIcon`](../src/lib/components/ui/button/button-icon.svelte) with `position="start"` or `position="end"`. That sets `data-icon` so button padding matches [shadcn-svelte](https://www.shadcn-svelte.com/docs/components/button#with-icon). You can also put `data-icon="inline-start"` or `data-icon="inline-end"` on the SVG directly.

**Brand / social logos:** Lucide does not ship trademark logos. Add small SVG components under [`src/lib/components/icons/`](../src/lib/components/icons/) (e.g. [`google-icon.svelte`](../src/lib/components/icons/google-icon.svelte)). Keep official brand colors on those assets; UI chrome stays on theme tokens.

## Shells

| Component                 | Role                                                                                       |
| ------------------------- | ------------------------------------------------------------------------------------------ |
| `site-container.svelte`   | Centered content width and gutters                                                         |
| `marketing-shell.svelte`  | Page frame. `variant` is `default`, `muted`, or `brand`                                    |
| `page-section.svelte`     | Section rhythm. Same variants. `pad="hero"` for the first band                             |
| `marketing-header.svelte` | Logo, links, and actions as props. Links from `lg`; a sheet with the same links below that |
| `marketing-footer.svelte` | Brand and link columns as props                                                            |
| `auth-shell.svelte`       | Form column plus brand slot                                                                |
| `app-shell.svelte`        | Signed-in frame: sidebar on the shell, page in a card panel, sheet below `lg`              |
| `app-page-header.svelte`  | Page title, optional actions, and the menu button below `lg`                               |

The shadcn set on [`/demo/ui`](../src/routes/demo/ui/+page.svelte) is button, input, select, label, card, separator, sheet, and dropdown-menu. The same page also shows [`appearance-strip.svelte`](../src/lib/components/theme/appearance-strip.svelte), [`password-field.svelte`](../src/lib/components/layout/password-field.svelte), and toast (`pushToast`). Layout samples: [`/demo/ui/marketing`](../src/routes/demo/ui/marketing/+page.svelte), [`/demo/ui/login`](../src/routes/demo/ui/login/+page.svelte). Signed-in-only pieces such as [`settings-section-nav.svelte`](../src/lib/components/layout/settings-section-nav.svelte) and [`app-shell.svelte`](../src/lib/components/layout/app-shell.svelte) are not duplicated there; use Settings or the app routes. Those demo routes load during `vite dev` and return 404 otherwise.

## Confirm dialog

Destructive or sensitive actions use [`ConfirmDialog`](../src/lib/components/confirm-dialog/confirm-dialog.svelte) from [`src/lib/components/confirm-dialog/`](../src/lib/components/confirm-dialog/). Bind `open`, pass `title`, optional `description`, `confirmLabel`, and `onConfirm`. Set `destructive` for a destructive confirm button. Bind `confirming` to disable controls while `onConfirm` runs.

## Toasts

Transient feedback uses [`src/lib/components/toast/`](../src/lib/components/toast/) (not shadcn). [`ToastRegion`](../src/lib/components/toast/toast-region.svelte) mounts from the root layout; call sites use `pushToast({ message, variant? })`. Toasts stack at the **bottom-right** (`rounded-xl` card, semantic **success / destructive / info** icons aligned to the first line when the message wraps). They slide up from the bottom, dismiss on the close control or after a timeout from [`reading-duration.ts`](../src/lib/components/toast/reading-duration.ts) (225 WPM, 3–12s). Validation errors stay inline on the form; use error toasts when a global nudge helps (e.g. OAuth link failed).
