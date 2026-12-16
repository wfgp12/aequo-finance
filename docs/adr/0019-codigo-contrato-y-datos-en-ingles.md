# ADR-0019: Código, contrato de la API y datos en inglés

## Estado
Aceptada (2026-12-08): la propuso arquitecto-back, el front dio su conformidad y el desarrollador la confirmó. Issues: back #85 y front #76.

## Contexto
Aequo nació con todo el código en español: clases, rutas, campos JSON, enumeraciones, códigos de error y colecciones de MongoDB. El desarrollador decidió el 2026-12-08 escribir en inglés como estándar en los dos repositorios. Primero lo decidió para los nombres internos, y ese mismo día lo amplió al contrato de la API y a MongoDB. Todavía no hay despliegue ni usuarios reales: los datos son de desarrollo y no hace falta conservarlos.

## Supuestos
- El cambio se hace antes del módulo 7 y antes del primer despliegue. Así, ADR-003 (script de migración) no aplica todavía.
- El frontend decide los errores por `code`, nunca por el texto. Cambiar los códigos rompe la integración, así que se coordina.

## Decisión
- Pasan a inglés los nombres internos (clases, métodos, variables, archivos y carpetas), las rutas y sus parámetros, los campos JSON, los valores de enumeraciones, los códigos de error, el header `X-Zona-Horaria` y las colecciones y campos de MongoDB.
- Siguen en español los textos que ve el usuario: `message`, `action`, los textos de las recomendaciones y los nombres de las categorías del sistema.
- La equivalencia de cada término está en `coordinacion/contratos/glosario-ingles.md`. Los contratos de cada módulo se reescriben con ese glosario.
- Las categorías del sistema traen una clave estable `systemKey` (`FOOD`, `OTHER_EXPENSES`…; `null` en las personales), para que el front las traduzca según el idioma del dispositivo (ADR-0018). `name` queda como respaldo.
- El campo que liga los datos a su usuario pasa de `usuarioId` a `userId`. La convención de RF-04 (eliminar la cuenta) se mantiene con el nombre nuevo.
- Orden:
  1. Se aprueba el glosario.
  2. El back cambia por TDD: el `tester` traduce criterios y pruebas, y el `implementador` el código.
  3. El front adapta sus adaptadores.
  4. Los PR de los dos repos se mezclan juntos o muy seguidos.
- Se descartó dejar el contrato en español con el código en inglés. Habría obligado a traducir en cada DTO y esquema, y dejaba dos idiomas en el mismo archivo.

## Consecuencias
- Cambio grande: toca casi todo `src/`, las pruebas, los criterios, Swagger, los contratos, `CLAUDE.md` (§4 a §6) y los agentes que citan nombres concretos.
- Rompe la integración mientras los dos repos no estén al día. Por eso se mezclan coordinados.
- Las bases de desarrollo se vacían o se vuelven a sembrar: no hay migración.
- El módulo 7 (presupuesto, ingresos recurrentes, indicadores) nace en inglés.
- Desde el primer despliegue con usuarios reales, cualquier cambio de nombre vuelve a exigir migración (ADR-003).
