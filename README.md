# Amadeus

Self hosted end-to-end encrypted cloud storage

## Structure

- `Next/` — Next.js frontend (port `10001`)
- `Elysia/` — Elysia v2 API backend (port `11001`)
- `Lib/` — Shared client types and components (`@NamelessLiberty/amadeus-lib`)
- `amadeus.json` — App configuration (ports, enabled targets, version, Infisical settings)

## Configuration

1. **App config (`amadeus.json`):**
   - Enable/disable `next` and `elysia` targets and adjust ports (`10001` / `11001`).
   - Configure `infisical.env`, `infisical.path` (`/amadeus`), and `infisical.projectId`.
2. **Environment variables (`.env.amadeus`):**
   - Pull from Infisical (also regenerates `Elysia/src/env/env.ts` and `env.d.ts`):
     ```bash
     bun run infisical-get
     ```
   - Or create `.env.amadeus` manually (at minimum `RATE_LIMIT_SECRET`) and run:
     ```bash
     bun run update-env
     ```
   - Push local changes back to Infisical:
     ```bash
     bun run infisical-push
     ```
3. **CI/CD (`.woodpecker.yml`):**
   - Configure repository secrets in Woodpecker: `infisical_token`, `elysia_url`, `next_url`.

## Starting & Building

- **Development (runs enabled targets with `.env.amadeus` injected):**
  ```bash
  bun dev
  ```
- **Build (Next.js + Elysia AOT binary):**
  ```bash
  bun build
  ```
- **Start production build:**
  ```bash
  bun start
  ```
- **Docker Compose:**
  ```bash
  docker compose up -d --build
  ```
- **Tests & Typecheck:**
  ```bash
  bun test
  bun check-types
  ```
- **Version Bump:**
  ```bash
  bun bump <major|minor|hotfix>
  ```
