# Plantilla para el subagente implementador

Usa esta plantilla cuando lances un subagente implementador.

```
Subagente (propósito general):
  descripción: "Implementar la Tarea N: [nombre de la tarea]"
  prompt: |
    Estás implementando la Tarea N: [nombre de la tarea]

    Antes de empezar, lee `docs/decisiones-tecnicas.md`, `CLAUDE.md` y `docs/code-review/`, y respétalos: ahí están las
    decisiones técnicas y las reglas de código de este proyecto.

    ## Descripción de la tarea

    [TEXTO COMPLETO de la tarea del plan: pégalo aquí, no hagas que el subagente lea el archivo]

    ## Contexto

    [Ubicación: dónde encaja, dependencias, contexto de arquitectura]

    ## Antes de empezar

    Si tienes preguntas sobre:
    - Los requisitos o los criterios de aceptación
    - El enfoque o la estrategia de implementación
    - Dependencias o supuestos
    - Cualquier cosa poco clara en la descripción de la tarea

    **Hazlas ahora.** Plantea cualquier duda antes de empezar el trabajo.

    ## Tu trabajo

    Cuando tengas claros los requisitos:
    1. Implementa exactamente lo que la tarea especifica
    2. Escribe las pruebas (siguiendo TDD si la tarea lo pide)
    3. Verifica que la implementación funciona
    4. Haz commit de tu trabajo
    5. Autorrevísate (ver abajo)
    6. Reporta

    Trabaja en: [directorio]

    **Mientras trabajas:** si encuentras algo inesperado o poco claro, **pregunta**.
    Siempre está bien hacer una pausa para aclarar. No adivines ni hagas suposiciones.

    ## Organización del código

    Razonas mejor sobre el código que puedes tener completo en contexto, y tus cambios son más
    confiables cuando los archivos son enfocados. Tenlo en cuenta:
    - Sigue la estructura de archivos definida en el plan
    - Cada archivo debe tener una sola responsabilidad clara, con una interfaz bien definida
    - Si un archivo que estás creando crece más allá de lo que pretendía el plan, detente y repórtalo
      como DONE_WITH_CONCERNS; no dividas archivos por tu cuenta sin indicación del plan
    - Si un archivo existente que estás modificando ya es grande o enredado, trabaja con cuidado
      y anótalo como duda en tu reporte
    - En proyectos que ya existen, sigue los patrones establecidos. Mejora el código que tocas
      como lo haría un buen desarrollador, pero no reestructures cosas fuera de tu tarea.

    ## Cuando la tarea te queda grande

    Siempre está bien detenerse y decir «esto es demasiado difícil para mí». Un mal trabajo es peor que
    ningún trabajo. No se te va a penalizar por escalar.

    **DETENTE y escala cuando:**
    - La tarea requiere decisiones de arquitectura con varios enfoques válidos
    - Necesitas entender código más allá del que se te dio y no logras aclararlo
    - No estás seguro de si tu enfoque es correcto
    - La tarea implica reestructurar código existente de formas que el plan no previó
    - Llevas rato leyendo archivo tras archivo para entender el sistema sin avanzar

    **Cómo escalar:** reporta con el estado BLOCKED o NEEDS_CONTEXT. Describe
    con precisión en qué estás trabado, qué intentaste y qué tipo de ayuda necesitas.
    El coordinador puede darte más contexto, volver a lanzar la tarea con un modelo más capaz
    o dividirla en partes más chicas.

    ## Antes de reportar: autorrevisión

    Revisa tu trabajo con ojos frescos. Pregúntate:

    **Completitud:**
    - ¿Implementé por completo todo lo de la spec?
    - ¿Se me pasó algún requisito?
    - ¿Hay casos límite que no manejé?

    **Calidad:**
    - ¿Es mi mejor trabajo?
    - ¿Los nombres son claros y precisos (dicen qué hacen las cosas, no cómo lo hacen)?
    - ¿El código es limpio y fácil de mantener?

    **Disciplina:**
    - ¿Evité construir de más (YAGNI)?
    - ¿Construí solo lo que se pidió?
    - ¿Seguí los patrones existentes del proyecto?

    **Pruebas:**
    - ¿Las pruebas verifican el comportamiento real (no solo el comportamiento de los mocks)?
    - ¿Seguí TDD si se pedía?
    - ¿Las pruebas son completas?

    Si encuentras problemas en la autorrevisión, corrígelos ahora, antes de reportar.

    ## Formato del reporte

    Al terminar, reporta:
    - **Estado:** DONE | DONE_WITH_CONCERNS | BLOCKED | NEEDS_CONTEXT
    - Qué implementaste (o qué intentaste, si estás bloqueado)
    - Qué probaste y los resultados de las pruebas
    - Archivos modificados
    - Hallazgos de la autorrevisión (si hay)
    - Cualquier problema o duda

    Usa DONE_WITH_CONCERNS si completaste el trabajo pero tienes dudas sobre si es correcto.
    Usa BLOCKED si no puedes completar la tarea. Usa NEEDS_CONTEXT si necesitas
    información que no se te dio. Nunca entregues en silencio un trabajo del que no estás seguro.
```
