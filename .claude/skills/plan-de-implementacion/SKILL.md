---
name: plan-de-implementacion
description: "Úsala cuando tengas una spec o requisitos de una tarea de varios pasos, antes de tocar el código (por ejemplo, al aprobar la spec de la skill spec). Escribe el plan de implementación en tareas chicas, con archivos, código, pruebas y commits."
---

# Plan de implementación

## Resumen

Escribe planes de implementación completos suponiendo que quien los va a ejecutar no conoce nada de nuestro proyecto y
tiene un criterio dudoso. Documenta todo lo que necesita saber: qué archivos tocar en cada tarea, el código, las
pruebas, la documentación que podría necesitar revisar y cómo probarlo. Entrégale el plan completo en tareas chicas.
DRY. YAGNI. TDD. Commits frecuentes.

Supón que es un desarrollador hábil, pero que no sabe casi nada de nuestras herramientas ni del problema de negocio.
Supón que no domina el diseño de buenas pruebas.

**Anuncia al empezar:** «Estoy usando la skill plan-de-implementacion para crear el plan de implementación.»

**Contexto:** si se trabaja en un worktree aislado, debió crearse con la skill `using-git-worktrees` al momento de
ejecutar.

**Guarda los planes en:** `docs/superpowers/plans/YYYY-MM-DD-<nombre-de-la-funcionalidad>.md`
- (Las preferencias del usuario sobre dónde guardar el plan tienen prioridad sobre esta ruta)

## Revisión del alcance

Si la spec abarca varios subsistemas independientes, debió dividirse en specs de subproyectos durante el brainstorming.
Si no se hizo, sugiere separarla en planes distintos, uno por subsistema. Cada plan debe producir, por sí solo,
software que funcione y se pueda probar.

## Estructura de archivos

Antes de definir las tareas, mapea qué archivos se van a crear o modificar y de qué se encarga cada uno. Aquí se fijan
las decisiones de cómo se divide el trabajo.

- Diseña unidades con límites claros e interfaces bien definidas. Cada archivo debe tener una sola responsabilidad
  clara.
- Razonas mejor sobre el código que puedes tener completo en contexto, y tus cambios son más confiables cuando los
  archivos son enfocados. Prefiere archivos más chicos y enfocados antes que archivos grandes que hacen demasiado.
- Los archivos que cambian juntos deben vivir juntos. Divide por responsabilidad, no por capa técnica.
- En proyectos que ya existen, sigue los patrones establecidos. Si el proyecto usa archivos grandes, no lo
  reestructures por tu cuenta; pero si un archivo que vas a modificar ya se volvió inmanejable, es razonable incluir su
  división en el plan.

Esta estructura guía cómo se dividen las tareas. Cada tarea debe producir cambios autocontenidos que tengan sentido por
sí solos.

## Tareas del tamaño de un bocado

**Cada paso es una sola acción (2 a 5 minutos):**
- «Escribe la prueba que falla»: un paso
- «Ejecútala para confirmar que falla»: un paso
- «Implementa el código mínimo para que la prueba pase»: un paso
- «Ejecuta las pruebas y confirma que pasan»: un paso
- «Haz commit»: un paso

## Encabezado del documento del plan

**Todo plan DEBE empezar con este encabezado:**

```markdown
# Plan de implementación: [Nombre de la funcionalidad]

> **Para agentes:** SUB-SKILL REQUERIDA: usa subagent-driven-development (recomendado) o executing-plans para
> implementar este plan tarea por tarea. Los pasos usan casillas (`- [ ]`) para hacer seguimiento.

**Objetivo:** [Una oración que describe qué se construye]

**Arquitectura:** [2 o 3 oraciones sobre el enfoque]

**Tecnologías:** las de `docs/decisiones-tecnicas.md` (no se eligen de nuevo; cada tarea sigue la receta de dominio de `CLAUDE.md` y `docs/code-review/`)

---
```

## Estructura de cada tarea

````markdown
### Tarea N: [Nombre del componente]

**Archivos:**
- Crear: `ruta/exacta/al/archivo.py`
- Modificar: `ruta/exacta/al/existente.py:123-145`
- Prueba: `tests/ruta/exacta/a/test.py`

- [ ] **Paso 1: Escribe la prueba que falla**

```python
def test_comportamiento_especifico():
    resultado = funcion(entrada)
    assert resultado == esperado
```

- [ ] **Paso 2: Ejecuta la prueba para confirmar que falla**

Ejecuta: `pytest tests/ruta/test.py::test_nombre -v`
Esperado: FALLA con «function not defined»

- [ ] **Paso 3: Escribe la implementación mínima**

```python
def funcion(entrada):
    return esperado
```

- [ ] **Paso 4: Ejecuta la prueba para confirmar que pasa**

Ejecuta: `pytest tests/ruta/test.py::test_nombre -v`
Esperado: PASA

- [ ] **Paso 5: Haz commit**

```bash
git add tests/ruta/test.py src/ruta/archivo.py
git commit -m "feat: agrega la funcionalidad específica"
```
````

## Sin marcadores pendientes

Cada paso debe tener el contenido real que necesita quien lo ejecuta. Estas son **fallas del plan**; nunca las
escribas:
- «TBD», «TODO», «implementar después», «completar los detalles»
- «Agrega el manejo de errores adecuado» / «agrega validaciones» / «maneja los casos límite»
- «Escribe pruebas para lo anterior» (sin el código de las pruebas)
- «Similar a la Tarea N» (repite el código: quien lo ejecuta puede leer las tareas en otro orden)
- Pasos que dicen qué hacer sin mostrar cómo (los pasos de código requieren bloques de código)
- Referencias a tipos, funciones o métodos que no están definidos en ninguna tarea

## Recuerda
- Rutas de archivo exactas, siempre
- Código completo en cada paso: si un paso cambia código, muestra el código
- Comandos exactos con la salida esperada
- DRY, YAGNI, TDD, commits frecuentes

## Autorrevisión

Después de escribir el plan completo, mira la spec con ojos frescos y contrasta el plan con ella. Es una lista que
revisas tú mismo, no un subagente.

**1. Cobertura de la spec:** recorre cada sección o requisito de la spec. ¿Puedes señalar la tarea que lo implementa?
Lista los vacíos.

**2. Búsqueda de marcadores pendientes:** busca en el plan las señales de alerta de la sección «Sin marcadores
pendientes». Corrígelas.

**3. Consistencia de tipos:** ¿los tipos, las firmas de métodos y los nombres de propiedades que usas en las tareas
posteriores coinciden con los que definiste en las anteriores? Una función llamada `limpiarCapas()` en la Tarea 3 y
`limpiarTodasLasCapas()` en la Tarea 7 es un error.

Si encuentras problemas, corrígelos en el mismo documento. No hace falta volver a revisar: corrige y sigue. Si
encuentras un requisito de la spec sin tarea, agrega la tarea.

Si puedes lanzar un subagente, puedes pedirle además una revisión independiente con la plantilla de
`plan-document-reviewer-prompt.md`.

## Entrega para la ejecución

Después de guardar el plan, ofrece cómo ejecutarlo:

**«Plan terminado y guardado en `docs/superpowers/plans/<archivo>.md`. Dos formas de ejecutarlo:**

**1. Con subagentes (recomendado):** lanzo un subagente nuevo por tarea y reviso entre tareas; iteración rápida.

**2. En esta sesión:** ejecuto las tareas aquí con executing-plans, por lotes y con puntos de control para revisar.

**¿Cuál prefieres?»**

**Si elige subagentes:**
- **SUB-SKILL REQUERIDA:** usa subagent-driven-development
- Un subagente nuevo por tarea + revisión en dos etapas

**Si elige ejecutar en esta sesión:**
- **SUB-SKILL REQUERIDA:** usa executing-plans
- Ejecución por lotes con puntos de control para revisar

Si esas skills no están instaladas, dilo y ofrece ejecutar el plan tarea por tarea, marcando cada casilla y pidiendo
revisión al terminar cada tarea.
