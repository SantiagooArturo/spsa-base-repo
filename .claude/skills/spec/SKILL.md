---
name: spec
description: "Úsala cuando haya un diseño validado (por ejemplo, al terminar la skill brainstorming) o cuando pidan escribir la especificación. Escribe el documento de diseño, lo revisa y pide la revisión del usuario antes de pasar al plan de implementación."
---

# Spec: el documento de diseño

Convierte el diseño validado en un documento escrito, revísalo y obtén la aprobación del usuario antes de pasar a la
implementación.

<HARD-GATE>
NO escribas código, no crees la estructura del proyecto ni tomes ninguna acción de implementación. Si todavía no hay un
diseño presentado y aprobado por el usuario, invoca primero la skill **brainstorming**.
</HARD-GATE>

## Checklist

DEBES crear una tarea para cada uno de estos puntos y completarlos en orden:

1. **Escribe el documento de diseño**: guárdalo en `docs/superpowers/specs/YYYY-MM-DD-<tema>-design.md` y haz commit
2. **Autorrevisión de la spec**: revisión rápida de marcadores pendientes, contradicciones, ambigüedad y alcance (ver
   abajo)
3. **El usuario revisa la spec escrita**: pide al usuario que revise el archivo de la spec antes de continuar
4. **Pasa a la implementación**: el siguiente paso es el plan de implementación (skill plan-de-implementacion)

## Flujo del proceso

```dot
digraph spec {
    "Escribir el documento de diseño" [shape=box];
    "Autorrevisión de la spec\n(corregir en el documento)" [shape=box];
    "¿El usuario revisa la spec?" [shape=diamond];
    "Plan de implementación" [shape=doublecircle];

    "Escribir el documento de diseño" -> "Autorrevisión de la spec\n(corregir en el documento)";
    "Autorrevisión de la spec\n(corregir en el documento)" -> "¿El usuario revisa la spec?";
    "¿El usuario revisa la spec?" -> "Escribir el documento de diseño" [label="pide cambios"];
    "¿El usuario revisa la spec?" -> "Plan de implementación" [label="aprobada"];
}
```

## Documentación

- Escribe el diseño validado (spec) en `docs/superpowers/specs/YYYY-MM-DD-<tema>-design.md`
  - (Las preferencias del usuario sobre dónde guardar la spec tienen prioridad sobre esta ruta)
- Cubre lo que se validó en el diseño: propósito, restricciones, criterios de éxito, usuarios y roles, pantallas,
  datos, reglas del negocio y estados
- La sección técnica dice «Según `docs/decisiones-tecnicas.md`» y solo agrega lo propio de esta app: dominios,
  tablas y columnas, rutas de la API, roles y permisos. No le pidas a la persona que apruebe decisiones técnicas
- Escribe de forma clara y concisa
- Haz commit del documento de diseño en git (si la carpeta todavía no es un repositorio git, omite este paso y avísalo)

## Autorrevisión de la spec

Después de escribir el documento, míralo con ojos frescos:

1. **Marcadores pendientes:** ¿hay «TBD», «TODO», «por definir», secciones incompletas o requisitos vagos? Corrígelos.
2. **Consistencia interna:** ¿alguna sección contradice a otra? ¿La arquitectura coincide con la descripción de las
   funcionalidades?
3. **Alcance:** ¿está lo bastante enfocada para un solo plan de implementación, o hay que descomponerla?
4. **Ambigüedad:** ¿algún requisito se puede interpretar de dos formas? Si es así, elige una y hazla explícita.

Corrige los problemas en el mismo documento. No hace falta volver a revisar: corrige y sigue.

Si puedes lanzar un subagente, puedes pedirle además una revisión independiente con la plantilla de
`spec-document-reviewer-prompt.md`.

## Revisión del usuario

Cuando pase la autorrevisión, pide al usuario que revise la spec escrita antes de continuar:

> «Escribí la spec y la guardé en `<ruta>`. Revísala y dime si quieres hacer algún cambio antes de que empecemos a
> escribir el plan de implementación.»

Espera la respuesta del usuario. Si pide cambios, hazlos y vuelve a pasar la autorrevisión. Solo continúa cuando el
usuario la apruebe.

## Implementación

- El siguiente paso es crear un plan de implementación detallado con la skill plan-de-implementacion
- NO invoques ninguna otra skill. plan-de-implementacion es el siguiente paso.

## Principios clave

- **Solo lo aprobado**: la spec recoge el diseño validado; no agregues funciones que no se aprobaron
- **YAGNI sin piedad**: si algo no se pidió, no va
- **Nada ambiguo**: cada requisito se entiende de una sola forma
- **El usuario aprueba**: sin su visto bueno no hay plan

---
Traducción al español de la parte «After the Design» de la skill «brainstorming» de superpowers 5.1.0 y de su
`spec-document-reviewer-prompt.md` (Jesse Vincent, licencia MIT; ver LICENSE.txt), separada como skill propia por
MyWorkIn.
