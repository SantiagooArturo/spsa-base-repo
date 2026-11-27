# Plantilla para crear aplicaciones con Claude Code

Base para **toda** aplicación nueva. Ya trae resueltas todas las decisiones técnicas
(`docs/decisiones-tecnicas.md`) y las reglas para Claude Code (`CLAUDE.md`): Claude
solo te pregunta por **tu proceso y el diseño**, nunca por tecnología.

## Crear una aplicación nueva

1. Crea tu repositorio desde la plantilla (privado) y clónalo:

   ```bash
   gh repo create mi-app --template SantiagooArturo/spsa-base-repo --private --clone
   cd mi-app
   pnpm install
   ```

2. Crea tu `.env` a partir de `.env.example` y llénalo **tú** (Claude no lo lee):
   - `DATABASE_URL`: la cadena de conexión de tu base en Neon.
   - `BETTER_AUTH_SECRET`: el resultado de `openssl rand -base64 32`.
   - `NEXT_PUBLIC_APP_URL`: `http://localhost:3000`.
3. `pnpm db:migrate` y `pnpm dev` → abre http://localhost:3000 y crea tu usuario.
4. Abre la carpeta en VS Code, inicia Claude Code y escribe:
   «Usa la skill brainstorming: quiero una herramienta para …».

Todas tus aplicaciones nacen de este repositorio: así Claude Code nunca te pregunta nada técnico y tú te enfocas en construir.

## Qué trae

| Archivo | Para qué |
|---|---|
| `CLAUDE.md` | Reglas para Claude Code: no preguntar nada técnico, dónde va cada cosa, cuándo algo está terminado. |
| `docs/decisiones-tecnicas.md` | Todas las preguntas técnicas y de arquitectura, ya respondidas. |
| `docs/code-review/` | Cómo se escribe el código (en inglés). |
| `.claude/skills/` | `brainstorming`, `spec`, `plan-de-implementacion` y `subagent-driven-development`, solo con preguntas de producto. |
| `.claude/settings.json` | Impide que Claude lea `.env` y `secretos/`. |
| `src/core/project/` | El ejemplo completo para copiar: tabla con filtros, formulario, modales, API y pruebas. |

---

# Detalle técnico (referencia, en inglés)

Opinionated Next 16 starter: **Elysia API + Better Auth + Drizzle/Postgres +
Eden/TanStack Query**, with a Result-pattern response envelope and one
`Project` CRUD domain to clone. No Firebase — Postgres only.

## Stack

Next 16 · React 19 · Elysia (`/api/v1`) · Better Auth (email+password) ·
Drizzle ORM + node-postgres · Eden + `eden-tanstack-react-query` · zod ·
shadcn/ui + Tailwind v4 · LogTape · Vitest · Biome.

## Setup

```bash
pnpm install
cp .env.example .env      # fill DATABASE_URL, BETTER_AUTH_SECRET, NEXT_PUBLIC_APP_URL
pnpm db:migrate           # apply migrations to your Postgres
pnpm dev                  # http://localhost:3000
```

`BETTER_AUTH_SECRET`: `openssl rand -base64 32`. `DATABASE_URL`: any Postgres
(Supabase, Neon, local). Env is validated at boot by `src/config/env.ts`.

## Architecture

Domains live under `src/core/<domain>/`:

| Layer | Holds |
|-------|-------|
| `domain/` | zod `schemas.ts` + inferred `types.ts` (single type source) |
| `server/repository/` | Drizzle access (`import "server-only"` + shared `db`) |
| `server/services/` | orchestration, returns `AsyncAppResult<T>`, enforces ownership |
| `server/api/` | Elysia leaf `*.route.ts` + a domain `router.ts` (prefix) |
| `client/` | Eden/TanStack-Query hooks + shadcn UI |

Wire rules: every response is the `CommonResponse` envelope
(`{ response?, code, status }`); expected 4xx are `err(AppErrors.x)` values, not
throws; authed routes carry both `.use(authed)` and `authed: true`.

### Add a new domain

Clone `src/core/project/` → `src/core/<domain>/`, add a
`schemas/<domain>-schema.ts` Drizzle table (export from `schemas/index.ts`),
then wire the domain router into `src/server/router.ts` with `.use(<domain>Router)`.
**A router isn't live until it's `.use()`d in `server/router.ts`.**
Regenerate + apply migrations: `pnpm db:generate && pnpm db:migrate`.

## Scripts

`pnpm dev | build | start` · `pnpm test` · `pnpm check` (Biome) ·
`pnpm typecheck` · `pnpm db:generate | db:migrate | db:studio`.

## Known notes

- OpenAPI (Scalar) is dev-only at `/api/v1/openapi`.
- `eden-tanstack-react-query` is at `^0.1.10`; if a proxy typing breaks after an
  upgrade, pin it.
- Better Auth UI components were installed via `pnpm dlx shadcn@latest add https://better-auth-ui.com/r/auth.json`
  and are vendored (editable) under `src/frontend/components/auth/`.
- `db.ts` uses `ssl: { rejectUnauthorized: false }` for convenience with hosted Postgres
  (Supabase, Neon); review this for production deployments.
