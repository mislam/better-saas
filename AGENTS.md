# Agent instructions

Humans: [`README.md`](README.md) (setup, commands, hooks, CI). This file is for **Cursor / coding agents** only.

What this repo is: [`README.md`](README.md). Follow that. Keep work scoped to [**Now**](docs/roadmap.md#now) unless the user asks for more.

## Working context

- **Active work:** [`docs/roadmap.md#now`](docs/roadmap.md#now) — one milestone at a time unless the user asks otherwise
- **Upcoming / Later:** [`docs/roadmap.md`](docs/roadmap.md)
- **Shipped milestones:** [`CHANGELOG.md`](CHANGELOG.md)
- **Stack, layout, database, auth, tests:** [`docs/engineering.md`](docs/engineering.md)

## Agent policy

Names, tooling, code, docs, commits, secrets, and git: [`.cursor/rules/conventions.mdc`](.cursor/rules/conventions.mdc).

## UI

Stack tokens and layout shells: [`docs/ui.md`](docs/ui.md). Reuse primitives under `src/lib/components/ui` and layout pieces under `src/lib/components/layout` before adding new ones. Extend or extract a shared component when a second call site would duplicate the same markup or behavior.

Hooks and CI: [`README.md`](README.md) ([Git hooks](README.md#git-hooks), [CI](README.md#ci)).

## Reviews (advisory — not a git hook)

| Trigger                | Rule                                                                 |
| ---------------------- | -------------------------------------------------------------------- |
| **Review staged**      | [`.cursor/rules/review-staged.mdc`](.cursor/rules/review-staged.mdc) |
| **Review branch** / PR | [`.cursor/rules/review-pr.mdc`](.cursor/rules/review-pr.mdc)         |
| **Ship milestone**     | [`.cursor/rules/changelog.mdc`](.cursor/rules/changelog.mdc)         |

Natural language is enough. A fully checked [**Now**](docs/roadmap.md#now) ships via [`.cursor/rules/changelog.mdc`](.cursor/rules/changelog.mdc) in the same turn.

## Svelte

### Svelte MCP

Config: [`.cursor/mcp.json`](.cursor/mcp.json).

When editing Svelte or SvelteKit:

1. **list-sections** — discover docs (use first).
2. **get-documentation** — fetch relevant sections.
3. **svelte-autofixer** — run on Svelte before finishing; repeat until clean.
4. **playground-link** — only after the user confirms; never for code committed to this repo.

Skills: [`.cursor/skills/`](.cursor/skills/) (`svelte-core-bestpractices`, `svelte-code-writer`). Prefer the **svelte-file-editor** subagent for component work when available.
