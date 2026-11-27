---
name: subagent-driven-development
description: "Úsala cuando vayas a ejecutar un plan de implementación con tareas independientes en la sesión actual (por ejemplo, el plan que escribió la skill plan-de-implementacion)."
---

# Desarrollo con subagentes

> **En esta plantilla:** las decisiones técnicas están en `docs/decisiones-tecnicas.md` y las reglas de código en
> `CLAUDE.md` y `docs/code-review/`. Los subagentes implementadores y revisores deben leerlos y respetarlos. Nunca se le
> hacen preguntas técnicas a la persona: solo de producto. Si un subagente pregunta algo técnico, la respuesta sale de
> esos documentos.

Ejecuta el plan lanzando un subagente nuevo por tarea, con una revisión en dos etapas después de cada una: primero la
revisión de cumplimiento de la spec y luego la revisión de calidad del código.

**Por qué subagentes:** delegas las tareas a agentes especializados con un contexto aislado. Si armas con precisión sus
instrucciones y su contexto, te aseguras de que se mantengan enfocados y cumplan su tarea. Nunca deben heredar el
contexto ni el historial de tu sesión: tú construyes exactamente lo que necesitan. Esto, además, conserva tu propio
contexto para el trabajo de coordinación.

**Principio central:** subagente nuevo por tarea + revisión en dos etapas (spec y luego calidad) = alta calidad e
iteración rápida.

**Ejecución continua:** no te detengas a consultar con la persona entre tareas. Ejecuta todas las tareas del plan sin
parar. Las únicas razones para detenerte son: un estado BLOCKED que no puedes resolver, una ambigüedad que de verdad
impide avanzar, o que todas las tareas estén terminadas. Preguntar «¿sigo?» y dar resúmenes de avance le hace perder el
tiempo: te pidió ejecutar el plan, así que ejecútalo.

## Cuándo usarla

```dot
digraph when_to_use {
    "¿Hay plan de implementación?" [shape=diamond];
    "¿Las tareas son mayormente independientes?" [shape=diamond];
    "¿Te quedas en esta sesión?" [shape=diamond];
    "subagent-driven-development" [shape=box];
    "Ejecución tarea por tarea en otra sesión" [shape=box];
    "Ejecución manual o brainstorming primero" [shape=box];

    "¿Hay plan de implementación?" -> "¿Las tareas son mayormente independientes?" [label="sí"];
    "¿Hay plan de implementación?" -> "Ejecución manual o brainstorming primero" [label="no"];
    "¿Las tareas son mayormente independientes?" -> "¿Te quedas en esta sesión?" [label="sí"];
    "¿Las tareas son mayormente independientes?" -> "Ejecución manual o brainstorming primero" [label="no - muy acopladas"];
    "¿Te quedas en esta sesión?" -> "subagent-driven-development" [label="sí"];
    "¿Te quedas en esta sesión?" -> "Ejecución tarea por tarea en otra sesión" [label="no - sesión paralela"];
}
```

**Frente a ejecutar el plan en una sesión paralela:**
- Misma sesión (sin cambio de contexto)
- Subagente nuevo por tarea (sin contaminar el contexto)
- Revisión en dos etapas después de cada tarea: primero cumplimiento de la spec, luego calidad del código
- Iteración más rápida (sin una persona en el medio entre tareas)

## El proceso

```dot
digraph process {
    rankdir=TB;

    subgraph cluster_per_task {
        label="Por tarea";
        "Lanza el subagente implementador (./implementer-prompt.md)" [shape=box];
        "¿El implementador hace preguntas?" [shape=diamond];
        "Responde las preguntas, da contexto" [shape=box];
        "El implementador implementa, prueba, hace commit y se autorrevisa" [shape=box];
        "Lanza el subagente revisor de spec (./spec-reviewer-prompt.md)" [shape=box];
        "¿El revisor de spec confirma que el código cumple la spec?" [shape=diamond];
        "El implementador corrige lo que falta de la spec" [shape=box];
        "Lanza el subagente revisor de calidad (./code-quality-reviewer-prompt.md)" [shape=box];
        "¿El revisor de calidad aprueba?" [shape=diamond];
        "El implementador corrige los problemas de calidad" [shape=box];
        "Marca la tarea como terminada en TodoWrite" [shape=box];
    }

    "Lee el plan, extrae todas las tareas con su texto completo, anota el contexto, crea el TodoWrite" [shape=box];
    "¿Quedan tareas?" [shape=diamond];
    "Lanza un subagente revisor final para toda la implementación" [shape=box];
    "Corre pnpm check, pnpm typecheck, pnpm test y pnpm build y haz el pull request" [shape=box style=filled fillcolor=lightgreen];

    "Lee el plan, extrae todas las tareas con su texto completo, anota el contexto, crea el TodoWrite" -> "Lanza el subagente implementador (./implementer-prompt.md)";
    "Lanza el subagente implementador (./implementer-prompt.md)" -> "¿El implementador hace preguntas?";
    "¿El implementador hace preguntas?" -> "Responde las preguntas, da contexto" [label="sí"];
    "Responde las preguntas, da contexto" -> "Lanza el subagente implementador (./implementer-prompt.md)";
    "¿El implementador hace preguntas?" -> "El implementador implementa, prueba, hace commit y se autorrevisa" [label="no"];
    "El implementador implementa, prueba, hace commit y se autorrevisa" -> "Lanza el subagente revisor de spec (./spec-reviewer-prompt.md)";
    "Lanza el subagente revisor de spec (./spec-reviewer-prompt.md)" -> "¿El revisor de spec confirma que el código cumple la spec?";
    "¿El revisor de spec confirma que el código cumple la spec?" -> "El implementador corrige lo que falta de la spec" [label="no"];
    "El implementador corrige lo que falta de la spec" -> "Lanza el subagente revisor de spec (./spec-reviewer-prompt.md)" [label="revisar de nuevo"];
    "¿El revisor de spec confirma que el código cumple la spec?" -> "Lanza el subagente revisor de calidad (./code-quality-reviewer-prompt.md)" [label="sí"];
    "Lanza el subagente revisor de calidad (./code-quality-reviewer-prompt.md)" -> "¿El revisor de calidad aprueba?";
    "¿El revisor de calidad aprueba?" -> "El implementador corrige los problemas de calidad" [label="no"];
    "El implementador corrige los problemas de calidad" -> "Lanza el subagente revisor de calidad (./code-quality-reviewer-prompt.md)" [label="revisar de nuevo"];
    "¿El revisor de calidad aprueba?" -> "Marca la tarea como terminada en TodoWrite" [label="sí"];
    "Marca la tarea como terminada en TodoWrite" -> "¿Quedan tareas?";
    "¿Quedan tareas?" -> "Lanza el subagente implementador (./implementer-prompt.md)" [label="sí"];
    "¿Quedan tareas?" -> "Lanza un subagente revisor final para toda la implementación" [label="no"];
    "Lanza un subagente revisor final para toda la implementación" -> "Corre pnpm check, pnpm typecheck, pnpm test y pnpm build y haz el pull request";
}
```

## Elección del modelo

Usa el modelo menos potente que pueda con cada rol, para ahorrar costo y ganar velocidad.

**Tareas de implementación mecánicas** (funciones aisladas, specs claras, 1 o 2 archivos): usa un modelo rápido y
barato. La mayoría de las tareas de implementación son mecánicas cuando el plan está bien especificado.

**Tareas de integración y de criterio** (coordinar varios archivos, reconocer patrones, depurar): usa un modelo
estándar.

**Tareas de arquitectura, diseño y revisión**: usa el modelo más capaz disponible.

**Señales de la complejidad de la tarea:**
- Toca 1 o 2 archivos con una spec completa → modelo barato
- Toca varios archivos con temas de integración → modelo estándar
- Requiere criterio de diseño o entender buena parte del código → el modelo más capaz

## Cómo manejar el estado del implementador

Los subagentes implementadores reportan uno de cuatro estados. Maneja cada uno como corresponde:

**DONE:** pasa a la revisión de cumplimiento de la spec.

**DONE_WITH_CONCERNS:** el implementador terminó el trabajo, pero señaló dudas. Lee esas dudas antes de seguir. Si son
sobre la corrección o el alcance, resuélvelas antes de la revisión. Si son observaciones (por ejemplo, «este archivo se
está poniendo grande»), anótalas y pasa a la revisión.

**NEEDS_CONTEXT:** al implementador le falta información que no se le dio. Dale el contexto que falta y vuelve a
lanzarlo.

**BLOCKED:** el implementador no puede completar la tarea. Evalúa el bloqueo:
1. Si es un problema de contexto, da más contexto y vuelve a lanzarlo con el mismo modelo
2. Si la tarea requiere más razonamiento, vuelve a lanzarlo con un modelo más capaz
3. Si la tarea es demasiado grande, divídela en partes más chicas
4. Si el plan mismo está mal, escala a la persona

**Nunca** ignores una escalada ni obligues al mismo modelo a reintentar sin cambios. Si el implementador dijo que está
trabado, algo tiene que cambiar.

## Plantillas de prompts

- `./implementer-prompt.md` - Lanzar el subagente implementador
- `./spec-reviewer-prompt.md` - Lanzar el subagente revisor de cumplimiento de la spec
- `./code-quality-reviewer-prompt.md` - Lanzar el subagente revisor de calidad del código

## Ejemplo de flujo

```
Tú: Estoy usando Desarrollo con subagentes para ejecutar este plan.

[Lee el archivo del plan una vez: docs/superpowers/plans/plan-de-la-funcionalidad.md]
[Extrae las 5 tareas con su texto completo y su contexto]
[Crea el TodoWrite con todas las tareas]

Tarea 1: Script de instalación del hook

[Toma el texto y el contexto de la Tarea 1 (ya extraídos)]
[Lanza el subagente de implementación con el texto completo de la tarea + contexto]

Implementador: «Antes de empezar: ¿el hook se instala a nivel de usuario o de sistema?»

Tú: «A nivel de usuario (~/.config/superpowers/hooks/)»

Implementador: «Entendido. Implementando...»
[Después] Implementador:
  - Implementé el comando install-hook
  - Agregué pruebas, 5/5 pasan
  - Autorrevisión: me faltaba el flag --force, lo agregué
  - Hice commit

[Lanza el revisor de cumplimiento de la spec]
Revisor de spec: ✅ Cumple la spec: todos los requisitos están, nada de más

[Toma los SHA de git, lanza el revisor de calidad]
Revisor de código: Fortalezas: buena cobertura de pruebas, limpio. Problemas: ninguno. Aprobado.

[Marca la Tarea 1 como terminada]

Tarea 2: Modos de recuperación

[Toma el texto y el contexto de la Tarea 2 (ya extraídos)]
[Lanza el subagente de implementación con el texto completo de la tarea + contexto]

Implementador: [Sin preguntas, avanza]
Implementador:
  - Agregué los modos verify/repair
  - 8/8 pruebas pasan
  - Autorrevisión: todo bien
  - Hice commit

[Lanza el revisor de cumplimiento de la spec]
Revisor de spec: ❌ Problemas:
  - Falta: reporte de avance (la spec dice «reportar cada 100 elementos»)
  - De más: agregó el flag --json (no se pidió)

[El implementador corrige los problemas]
Implementador: Quité el flag --json, agregué el reporte de avance

[El revisor de spec revisa de nuevo]
Revisor de spec: ✅ Ahora cumple la spec

[Lanza el revisor de calidad]
Revisor de código: Fortalezas: sólido. Problemas (Importante): número mágico (100)

[El implementador corrige]
Implementador: Extraje la constante PROGRESS_INTERVAL

[El revisor de código revisa de nuevo]
Revisor de código: ✅ Aprobado

[Marca la Tarea 2 como terminada]

...

[Después de todas las tareas]
[Lanza el revisor de código final]
Revisor final: Todos los requisitos se cumplen, listo para integrar

¡Listo!
```

## Ventajas

**Frente a la ejecución manual:**
- Los subagentes siguen TDD de forma natural
- Contexto nuevo por tarea (sin confusiones)
- Seguro en paralelo (los subagentes no se estorban)
- El subagente puede hacer preguntas (antes Y durante el trabajo)

**Frente a ejecutar el plan en una sesión paralela:**
- Misma sesión (sin traspaso)
- Avance continuo (sin esperas)
- Puntos de revisión automáticos

**Ganancias de eficiencia:**
- Sin el costo de leer archivos (el coordinador da el texto completo)
- El coordinador elige exactamente el contexto que hace falta
- El subagente recibe la información completa desde el inicio
- Las preguntas salen antes de empezar el trabajo (no después)

**Controles de calidad:**
- La autorrevisión detecta problemas antes del traspaso
- Revisión en dos etapas: cumplimiento de la spec y luego calidad del código
- Los ciclos de revisión aseguran que las correcciones de verdad funcionen
- El cumplimiento de la spec evita construir de más o de menos
- La calidad del código asegura que la implementación esté bien hecha

**Costo:**
- Más invocaciones de subagentes (implementador + 2 revisores por tarea)
- El coordinador hace más trabajo de preparación (extraer todas las tareas al inicio)
- Los ciclos de revisión agregan iteraciones
- Pero detecta los problemas temprano (más barato que depurar después)

## Señales de alerta

**Nunca:**
- Empieces a implementar en la rama main/master sin el consentimiento explícito de la persona
- Te saltes revisiones (cumplimiento de la spec O calidad del código)
- Sigas con problemas sin corregir
- Lances varios subagentes de implementación en paralelo (conflictos)
- Hagas que el subagente lea el archivo del plan (dale el texto completo)
- Te saltes el contexto de ubicación (el subagente necesita entender dónde encaja la tarea)
- Ignores las preguntas del subagente (respóndelas antes de dejarlo avanzar)
- Aceptes un «casi» en el cumplimiento de la spec (si el revisor de spec encontró problemas, no está terminado)
- Te saltes los ciclos de revisión (el revisor encontró problemas = el implementador corrige = se revisa de nuevo)
- Dejes que la autorrevisión del implementador reemplace a la revisión real (ambas hacen falta)
- **Empieces la revisión de calidad antes de que el cumplimiento de la spec esté en ✅** (orden equivocado)
- Pases a la siguiente tarea mientras alguna de las dos revisiones tenga problemas abiertos

**Si el subagente hace preguntas:**
- Responde con claridad y por completo
- Da contexto adicional si hace falta
- No lo apures para que implemente

**Si el revisor encuentra problemas:**
- El implementador (el mismo subagente) los corrige
- El revisor revisa de nuevo
- Repite hasta que apruebe
- No te saltes la nueva revisión

**Si el subagente falla en la tarea:**
- Lanza un subagente de corrección con instrucciones específicas
- No intentes corregirlo a mano (contamina el contexto)

## Integración

**Flujo de trabajo requerido:**
- **Rama de trabajo:** trabaja en una rama `feat/<tema>`, nunca directo en main
- **plan-de-implementacion** - Crea el plan que esta skill ejecuta
- **Revisión de código:** los subagentes revisores usan las plantillas de esta carpeta (`./spec-reviewer-prompt.md` y
  `./code-quality-reviewer-prompt.md`); el revisor final usa `./code-quality-reviewer-prompt.md` sobre todo el rango de
  commits
- **Al terminar:** corre `pnpm check`, `pnpm typecheck`, `pnpm test` y `pnpm build` y haz el pull request a main

**Los subagentes deben:**
- Seguir TDD en cada tarea: primero la prueba que falla, luego el código mínimo que la hace pasar

**Flujo alternativo:**
- Ejecutar el plan tarea por tarea en otra sesión, en lugar de hacerlo en esta misma sesión

---
Traducción al español de la skill “subagent-driven-development” de superpowers 5.1.0 (Jesse Vincent, licencia MIT; ver
LICENSE.txt), por MyWorkIn.
Cambios respecto del original: nota inicial sobre `docs/decisiones-tecnicas.md`, `CLAUDE.md` y `docs/code-review/`
(y sin preguntas técnicas a la persona); las referencias a skills que no están en esta plantilla se reemplazan por
plan-de-implementacion o por la instrucción directa (rama `feat/<tema>` en vez de worktrees; `pnpm check`,
`pnpm typecheck`, `pnpm test`, `pnpm build` y pull request en vez de finishing-a-development-branch; plantilla de
revisión de código incluida en `code-quality-reviewer-prompt.md` en vez de requesting-code-review).
