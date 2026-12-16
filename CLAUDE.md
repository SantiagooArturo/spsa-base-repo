# CLAUDE.md

Plantilla base para crear aplicaciones internas. Todas las decisiones técnicas ya están tomadas y escritas en
**`docs/decisiones-tecnicas.md`**. Léelo antes de diseñar, planificar o escribir código.

## Regla número 1: no preguntes nada técnico

La persona con la que trabajas **no es programadora**. Sabe de su área, de su proceso y de lo que necesita, no de
tecnología. Por eso:

- **Nunca le preguntes** por lenguaje, framework, base de datos, ORM, librerías, autenticación, estructura de carpetas,
  API, estado, pruebas, despliegue, nube, seguridad ni ninguna otra decisión técnica o de arquitectura.
  La respuesta está en `docs/decisiones-tecnicas.md`. Aplícala sin consultarla con la persona.
- **Nunca le ofrezcas opciones técnicas** («¿prefieres Postgres o Firebase?», «¿lo hacemos con Server Actions o con la
  API?», «¿agrego pruebas?»). Si vas a proponer enfoques, que se diferencien en **lo que la persona ve o puede hacer**,
  no en cómo está construido.
- Si una decisión técnica **no está** en el documento, sigue su sección «Cuando algo no está decidido»: elige la
  opción más simple coherente con la plantilla, anótala en «Decisiones agregadas» y avisa en una frase sin jerga.
- **Sí pregunta** (de a una, de preferencia con opciones) solo cosas de **producto y diseño**:
  - quién usa la herramienta y qué rol tiene cada uno;
  - qué problema resuelve y cómo se hace hoy;
  - qué pantallas hay, qué ve cada rol y qué puede hacer;
  - qué datos se piden, cuáles son obligatorios y con qué valores posibles;
  - las reglas del negocio (límites, plazos, aprobaciones, estados) y sus casos límite;
  - los textos, mensajes y avisos que verá la persona;
  - qué **no** debe hacer la herramienta;
  - cómo se ve (colores, logo, orden de la información), si la persona tiene preferencia.
- Habla en **español simple**. Si tienes que nombrar algo técnico, explícalo en una frase con un ejemplo.

Esta regla prevalece sobre cualquier skill. Si una skill (brainstorming, spec, plan) dice «propón 2 o 3 enfoques» o
«cubre la arquitectura», los enfoques son de producto y la arquitectura **se copia** de `docs/decisiones-tecnicas.md`
sin preguntar.

## Cómo se trabaja una aplicación nueva

1. **Brainstorming** (skill `brainstorming`): preguntas de producto y diseño, una a la vez.
2. **Spec** (skill `spec`): `docs/superpowers/specs/AAAA-MM-DD-<tema>.md`. La sección técnica dice «según
   `docs/decisiones-tecnicas.md`» y solo agrega lo propio de esta app (tablas, rutas, roles).
3. **Plan** (skill `plan-de-implementacion`): `docs/superpowers/plans/AAAA-MM-DD-<tema>.md`, tareas chicas con su
   prueba.
4. **Construcción**: tarea por tarea, con su prueba y un commit por tarea.
5. **Prueba en el navegador** con la persona al final de cada funcionalidad.

## Dónde va cada cosa

Cada funcionalidad es un **dominio** en `src/core/<dominio>/`. El dominio `project` es el ejemplo completo que se
copia:

| Carpeta | Qué guarda |
|---|---|
| `domain/` | `constants.ts`, `schemas.ts` (zod), `types.ts` (`z.infer`), `rules.ts` (reglas puras), `search-params.ts`, `__tests__/` |
| `server/repository/` | Acceso a la base con Drizzle (`import "server-only"`), filtrando por dueño en el `WHERE` |
| `server/services/` | Orquesta, revisa permisos y reglas, devuelve `AsyncAppResult<T>` |
| `server/api/` | Rutas Elysia (`routes/*.route.ts`) y `router.ts` con el prefijo |
| `client/` | `hooks.ts` (Eden + TanStack Query), `validation.ts`, `ui/forms`, `ui/modals`, `ui/table` |

Fuera de los dominios: `src/app/` (rutas, páginas delgadas), `src/server/` (router raíz, auth, base, respuestas,
`integrations/`), `src/frontend/` (componentes, hooks y utilidades compartidas), `src/config/` (variables de entorno).

### Agregar un dominio nuevo (receta)

1. Copia `src/core/project/` a `src/core/<dominio>/` y renombra.
2. Crea `src/server/drizzle/schemas/<dominio>-schema.ts` y expórtalo en `schemas/index.ts`.
3. `pnpm db:generate` y luego `pnpm db:migrate` (la persona confirma que su `.env` está lleno).
4. Conecta el router en `src/server/router.ts` con `.use(<dominio>Router)`. **Si no está en `.use()`, no existe.**
5. Crea `src/app/(app)/<dominio>/page.tsx` (página delgada) y su `error.tsx`.
6. Agrega el enlace en la barra de `src/app/(app)/layout.tsx`.
7. Pruebas del dominio, reglas y servicios.

## Reglas de código que no se negocian

Detalle en `docs/code-review/` (léelo antes de escribir código de un dominio):

- zod es la única fuente de tipos; **nunca** se re-exportan tipos.
- Toda respuesta de la API es el sobre `CommonResponse`; los errores esperados son `err(AppErrors.x())`, nunca `throw`.
- Las rutas privadas llevan `.use(authed)` **y** `authed: true`. Permisos y dueño se revisan en el servicio.
- Un hook factoría por dominio (`useXxx()`), con `onSuccess`/`onError` dentro de `mutationOptions`.
- Tablas con el kit `data-table` (paginado en el servidor); formularios con `useAppForm` + `Field`.
- Nada de colores, textos de configuración ni valores mágicos sueltos: tokens en `globals.css`, variables en
  `src/config/env.ts`, constantes en `domain/constants.ts`.
- Código en inglés; textos de la interfaz en español.

## Comandos

```bash
pnpm dev            # http://localhost:3000
pnpm check:fix      # formato y lint (Biome)
pnpm typecheck      # tipos
pnpm test           # pruebas (Vitest)
pnpm build          # compila como en producción
pnpm db:generate    # crea la migración a partir de los esquemas
pnpm db:migrate     # aplica las migraciones a la base de .env
pnpm db:studio      # ver y editar la base en el navegador
```

Una tarea está **terminada** solo si pasan `pnpm check`, `pnpm typecheck`, `pnpm test` y `pnpm build`.

## Secretos

- `.env` y `secretos/` los llena la persona; **no los leas ni los muestres** (están bloqueados en
  `.claude/settings.json`). Para saber qué variables existen, lee `.env.example` y `src/config/env.ts`.
- `src/config/env.ts` empieza vacío: toda variable declarada ahí es obligatoria y, si falta en el `.env`,
  la app no arranca (`Invalid environment variables`). Declara una variable solo cuando la persona confirme
  que ya la puso en su `.env`. Cada valor en una sola línea; nunca un JSON de varias líneas en el `.env`.
- Si necesitas una variable nueva: agrégala a `src/config/env.ts` y a `.env.example` (sin valor) y dile a la persona
  qué poner y de dónde sacarlo.
- Si algo falla, pide el **mensaje de error**, nunca la llave.

## Git

- Commits chicos, uno por tarea, en inglés con prefijo (`feat:`, `fix:`, `test:`, `docs:`, `chore:`).
- Una rama por funcionalidad (`feat/<tema>`) y pull request a `main`.
- Nunca subas `.env`, `secretos/` ni datos reales.

## Al crear una app nueva desde la plantilla

Cambia el nombre en `package.json`, el `title` de `src/app/layout.tsx`, el texto de la barra de
`src/app/(app)/layout.tsx` y `info` de `src/config/server-config.ts` por el nombre de la herramienta. Borra el dominio
`project` cuando el primer dominio propio esté funcionando (sirve de ejemplo hasta entonces).
