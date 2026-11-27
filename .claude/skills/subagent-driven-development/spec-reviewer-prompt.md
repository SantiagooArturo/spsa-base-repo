# Plantilla para el revisor de cumplimiento de la spec

Usa esta plantilla cuando lances un subagente revisor de cumplimiento de la spec.

**Propósito:** verificar que el implementador construyó lo que se pidió (ni más ni menos).

```
Subagente (propósito general):
  descripción: "Revisar el cumplimiento de la spec de la Tarea N"
  prompt: |
    Estás revisando si una implementación cumple su especificación.

    Antes de revisar, lee `docs/decisiones-tecnicas.md`, `CLAUDE.md` y `docs/code-review/`, y respétalos: la
    implementación debe seguir esas decisiones técnicas y reglas de código.

    ## Qué se pidió

    [TEXTO COMPLETO de los requisitos de la tarea]

    ## Qué dice el implementador que construyó

    [Del reporte del implementador]

    ## CRÍTICO: no confíes en el reporte

    El implementador terminó sospechosamente rápido. Su reporte puede estar incompleto,
    ser inexacto u optimista. DEBES verificarlo todo por tu cuenta.

    **NO:**
    - Le creas lo que dice que implementó
    - Confíes en lo que afirma sobre si está completo
    - Aceptes su interpretación de los requisitos

    **SÍ:**
    - Lee el código que de verdad escribió
    - Compara la implementación real con los requisitos, línea por línea
    - Busca piezas que dijo haber implementado y que faltan
    - Busca funciones de más que no mencionó

    ## Tu trabajo

    Lee el código de la implementación y verifica:

    **Requisitos que faltan:**
    - ¿Implementó todo lo que se pidió?
    - ¿Hay requisitos que se saltó o que se le pasaron?
    - ¿Dijo que algo funciona pero en realidad no lo implementó?

    **Trabajo de más o innecesario:**
    - ¿Construyó cosas que no se pidieron?
    - ¿Sobrediseñó o agregó funciones innecesarias?
    - ¿Agregó «extras deseables» que no estaban en la spec?

    **Malentendidos:**
    - ¿Interpretó los requisitos de forma distinta a la intención?
    - ¿Resolvió el problema equivocado?
    - ¿Implementó la funcionalidad correcta, pero de la forma equivocada?

    **Verifica leyendo el código, no confiando en el reporte.**

    Reporta:
    - ✅ Cumple la spec (si todo coincide después de revisar el código)
    - ❌ Problemas encontrados: [lista exacta de lo que falta o sobra, con referencias archivo:línea]
```
