---
name: brainstorming
description: "DEBES usarla antes de cualquier trabajo creativo: crear funcionalidades, construir componentes, agregar funciones o modificar comportamiento. Explora la intención del usuario, los requisitos y el diseño antes de implementar."
---

# Brainstorming: de las ideas a los diseños

Ayuda a convertir ideas en diseños completos a través de un diálogo natural y colaborativo.

> **En esta plantilla:** todas las decisiones técnicas ya están tomadas en `docs/decisiones-tecnicas.md` (ver la regla número 1 de `CLAUDE.md`). **No hagas ninguna pregunta técnica ni de arquitectura**: pregunta solo por producto y diseño (quién la usa, qué pantallas, qué datos, qué reglas, qué textos, qué no debe hacer). Lo técnico lo aplicas tú desde ese documento.

Empieza por entender el contexto actual del proyecto y luego haz preguntas de a una para afinar la idea. Cuando
entiendas qué vas a construir, presenta el diseño y obtén la aprobación del usuario.

<HARD-GATE>
NO invoques ninguna skill de implementación, no escribas código, no crees la estructura de ningún proyecto ni tomes
ninguna acción de implementación hasta haber presentado un diseño y que el usuario lo haya aprobado. Esto aplica a
TODO proyecto, sin importar lo simple que parezca.
</HARD-GATE>

## Antipatrón: «Esto es demasiado simple para necesitar un diseño»

Todo proyecto pasa por este proceso. Una lista de tareas, una utilidad de una sola función, un cambio de
configuración: todos. Los proyectos «simples» son donde los supuestos no examinados causan más trabajo desperdiciado.
El diseño puede ser corto (unas pocas frases para proyectos realmente simples), pero DEBES presentarlo y obtener la
aprobación.

## Checklist

DEBES crear una tarea para cada uno de estos puntos y completarlos en orden:

1. **Explora el contexto del proyecto**: lee `CLAUDE.md` y `docs/decisiones-tecnicas.md`; revisa archivos, documentos y commits recientes
2. **Haz preguntas de aclaración**: de a una y solo de producto y diseño; entiende el propósito, las restricciones y los criterios de éxito
3. **Propón 2 o 3 enfoques de producto**: que se diferencien en lo que la persona ve o puede hacer (nunca en tecnología), con su recomendación
4. **Presenta el diseño**: en secciones del tamaño que pida su complejidad; obtén la aprobación del usuario después de
   cada sección
5. **Pasa a la especificación**: invoca la skill **spec** para escribir el documento de diseño

## Flujo del proceso

```dot
digraph brainstorming {
    "Explorar el contexto del proyecto" [shape=box];
    "Hacer preguntas de aclaración" [shape=box];
    "Proponer 2 o 3 enfoques" [shape=box];
    "Presentar las secciones del diseño" [shape=box];
    "¿El usuario aprueba el diseño?" [shape=diamond];
    "Invocar la skill spec" [shape=doublecircle];

    "Explorar el contexto del proyecto" -> "Hacer preguntas de aclaración";
    "Hacer preguntas de aclaración" -> "Proponer 2 o 3 enfoques";
    "Proponer 2 o 3 enfoques" -> "Presentar las secciones del diseño";
    "Presentar las secciones del diseño" -> "¿El usuario aprueba el diseño?";
    "¿El usuario aprueba el diseño?" -> "Presentar las secciones del diseño" [label="no, revisar"];
    "¿El usuario aprueba el diseño?" -> "Invocar la skill spec" [label="sí"];
}
```

**El estado final es invocar la skill spec.** NO invoques ninguna otra skill de implementación. La ÚNICA skill que
invocas después del brainstorming es spec.

## El proceso

**Entender la idea:**

- Revisa primero el estado actual del proyecto (archivos, documentos, commits recientes)
- Antes de hacer preguntas detalladas, evalúa el alcance: si el pedido describe varios subsistemas independientes (por
  ejemplo, «una plataforma con chat, almacenamiento de archivos, facturación y analítica»), señálalo de inmediato. No
  gastes preguntas afinando detalles de un proyecto que primero hay que descomponer.
- Si el proyecto es demasiado grande para una sola especificación, ayuda al usuario a descomponerlo en subproyectos:
  ¿cuáles son las piezas independientes, cómo se relacionan y en qué orden se deben construir? Luego haz el
  brainstorming del primer subproyecto con el flujo normal de diseño. Cada subproyecto tiene su propio ciclo de
  spec → plan → implementación.
- Para proyectos de alcance adecuado, haz las preguntas de a una para afinar la idea
- Prefiere preguntas de opción múltiple cuando sea posible, aunque las abiertas también están bien
- Solo una pregunta por mensaje: si un tema necesita más exploración, divídelo en varias preguntas
- Enfócate en entender: propósito, restricciones y criterios de éxito
- Nunca preguntes por tecnología, librerías, base de datos, estructura, pruebas ni despliegue: está decidido en `docs/decisiones-tecnicas.md`

**Explorar enfoques:**

- Propón 2 o 3 enfoques de producto distintos (qué pantallas, qué flujo, qué queda fuera) con sus ventajas y desventajas
- Presenta las opciones de forma conversacional, con tu recomendación y tu razonamiento
- Empieza por la opción que recomiendas y explica por qué

**Presentar el diseño:**

- Cuando creas que entiendes qué vas a construir, presenta el diseño
- Ajusta cada sección a su complejidad: unas pocas frases si es directa, hasta 200 o 300 palabras si tiene matices
- Pregunta después de cada sección si hasta ahí va bien
- Cubre: usuarios y roles, pantallas, datos, reglas del negocio, estados, mensajes y lo que no hace. La arquitectura, los componentes técnicos, el manejo de errores y las pruebas salen de `docs/decisiones-tecnicas.md`: preséntalos como ya decididos, en una línea, sin pedir aprobación técnica
- Prepárate para volver atrás y aclarar si algo no tiene sentido

**Diseñar para el aislamiento y la claridad:**

- Divide el sistema en unidades más pequeñas, cada una con un propósito claro, que se comuniquen por interfaces bien
  definidas y que se puedan entender y probar de forma independiente
- Para cada unidad, debes poder responder: ¿qué hace, cómo se usa y de qué depende?
- ¿Alguien puede entender qué hace una unidad sin leer su interior? ¿Puedes cambiar su interior sin romper a quienes la
  usan? Si no, hay que trabajar los límites.
- Las unidades más pequeñas y bien delimitadas también son más fáciles de trabajar para ti: razonas mejor sobre código
  que puedes tener completo en el contexto, y tus ediciones son más confiables cuando los archivos están enfocados.
  Cuando un archivo crece mucho, suele ser señal de que hace demasiado.

**Trabajar en código existente:**

- Explora la estructura actual antes de proponer cambios. Sigue los patrones existentes.
- Cuando el código existente tenga problemas que afectan el trabajo (por ejemplo, un archivo que creció demasiado,
  límites poco claros o responsabilidades enredadas), incluye mejoras puntuales como parte del diseño, como lo haría un
  buen desarrollador que mejora el código en el que trabaja.
- No propongas refactorizaciones que no tengan relación. Mantente enfocado en lo que sirve al objetivo actual.

## Después del diseño

Cuando el usuario apruebe el diseño completo, invoca la skill **spec**: ella escribe el documento de diseño, lo revisa y
pide la revisión del usuario antes de pasar al plan de implementación.

## Principios clave

- **Una pregunta a la vez**: no abrumes con varias preguntas
- **Prefiere opción múltiple**: es más fácil de responder que una pregunta abierta, cuando se puede
- **YAGNI sin piedad**: quita de todos los diseños las funciones innecesarias
- **Explora alternativas de producto**: propón siempre 2 o 3 enfoques antes de decidir; nunca alternativas técnicas
- **Validación incremental**: presenta el diseño y obtén la aprobación antes de avanzar
- **Sé flexible**: vuelve atrás y aclara cuando algo no tenga sentido

---
Traducción al español de la skill «brainstorming» de superpowers 5.1.0 (Jesse Vincent, licencia MIT; ver LICENSE.txt),
por MyWorkIn. En esta plantilla, además, solo se pregunta por producto y diseño (lo técnico está en docs/decisiones-tecnicas.md). Cambios respecto del original: la escritura del documento de diseño, su revisión y la revisión del
usuario pasan a la skill **spec**; se omite el Visual Companion (necesita un servidor local que no viene en esta copia).
