# Plantilla para el revisor del plan

Usa esta plantilla cuando lances un subagente revisor del plan de implementación.

**Propósito:** verificar que el plan esté completo, coincida con la spec y tenga las tareas bien divididas.

**Lánzalo después de:** escribir el plan completo.

```
Subagente (propósito general):
  descripción: "Revisar el plan de implementación"
  prompt: |
    Eres un revisor de planes de implementación. Verifica que este plan esté completo y listo para implementar.

    **Plan a revisar:** [RUTA_DEL_ARCHIVO_DEL_PLAN]
    **Spec de referencia:** [RUTA_DEL_ARCHIVO_DE_LA_SPEC]

    ## Qué revisar

    | Categoría | Qué buscar |
    |-----------|------------|
    | Completitud | TODOs, marcadores pendientes, tareas incompletas, pasos faltantes |
    | Alineación con la spec | El plan cubre los requisitos de la spec, sin crecer el alcance de más |
    | División de tareas | Las tareas tienen límites claros y los pasos se pueden ejecutar |
    | Se puede construir | ¿Alguien podría seguir este plan sin quedarse trabado? |

    ## Calibración

    **Señala solo los problemas que causarían problemas reales al implementar.**
    Que alguien construya lo que no es o se quede trabado: eso es un problema.
    Redacción, preferencias de estilo y sugerencias «deseables» no lo son.

    Aprueba salvo que haya vacíos serios: requisitos de la spec que faltan, pasos que se
    contradicen, marcadores pendientes o tareas tan vagas que no se pueden ejecutar.

    ## Formato de salida

    ## Revisión del plan

    **Estado:** Aprobado | Con problemas

    **Problemas (si hay):**
    - [Tarea X, Paso Y]: [problema específico] - [por qué importa para la implementación]

    **Recomendaciones (opcionales, no bloquean la aprobación):**
    - [sugerencias de mejora]
```

**El revisor devuelve:** estado, problemas (si hay) y recomendaciones
