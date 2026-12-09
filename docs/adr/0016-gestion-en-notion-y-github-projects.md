# ADR-0016: El plan vive en Notion y la ejecución en GitHub Projects

## Estado
Aceptada (2026-12-08).

## Contexto
Hasta ahora la EDT en Notion («Paquetes de trabajo») guardaba todo: paquetes, fechas, diccionario y también el avance de cada paquete, con el número de PR escrito a mano en Notas. Con dos repos (backend y frontend) y un arquitecto por repo, el avance quedaba lejos del código: no había forma de ver desde GitHub qué paquete estaba en curso, qué PR lo cerraba ni qué quedaba pendiente entre repos. Las skills de `flujo-proyectos-agentes` traen ahora un módulo de gestión que permite elegir dónde vive cada cosa.

## Opciones
| Opción | A favor | En contra |
|---|---|---|
| Solo Notion | Ya existe; el Gantt y el diccionario se presentan bien a terceros | El avance se actualiza a mano y no queda enlazado a los PR |
| Solo GitHub Projects | Todo junto al código; los PR cierran los issues solos | Se pierde la vista del plan que se presenta fuera de GitHub; habría que migrar el diccionario |
| Ambas | Cada herramienta hace lo que mejor sabe hacer | Dos lugares que mantener; exige una regla clara para no duplicar datos |

## Decisión
Se usan las dos, con una sola fuente de verdad por dato:

- **Notion** guarda el plan: paquetes, fechas y diccionario. El Estado de una fila cambia solo al abrir y al cerrar el paquete, no tarea por tarea.
- **GitHub Projects** ([Project 6](https://github.com/users/wfgp12/projects/6)) guarda la ejecución: un issue padre por subpaquete (etiqueta `subpaquete`) y un sub-issue por paquete (etiqueta `paquete`) en el repo donde se implementa, con los campos Status, Código y Módulo.
- **El puente** es un enlace en cada lado: la propiedad URL «Issue» de cada fila de Notion apunta al issue del paquete, y el cuerpo del issue apunta a la fila. No se copian descripciones.
- Cada repo declara la configuración en el bloque `gestion` de su `CLAUDE.md`, que leen las skills `proyecto-desarrollo` y `proyecto-auditoria`.

Ciclo de un paquete: tomar su issue (o crearlo si no existe), pasarlo a En curso y asignarlo, abrir la rama `feature/<código>-<nombre>` y cerrar con un PR que diga `Closes #<issue>`. La fila de Notion pasa a Hecho cuando se cierra el issue padre del subpaquete.

## Consecuencias
- Los 29 paquetes pendientes se cargaron como issues el 2026-12-08: 10 padres y 29 sub-issues repartidos en `aequo-backend`, `aequo-frontend` y `aequo-finance`.
- Los paquetes ya cerrados se quedan solo en Notion; no se crean issues retroactivos.
- Los hallazgos de revisión que no se resuelven en el PR y los pendientes entre repos se registran como issues nuevos, en vez de notas en Notion o en `coordinacion/`.
- Los paquetes de documentación y de pruebas con usuarios viven en `aequo-finance`, que no tiene código.
