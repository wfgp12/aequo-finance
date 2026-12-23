# Decisiones de Arquitectura (ADR) — Aequo

Registro de decisiones de arquitectura del proyecto, en formato [Architecture Decision Record](https://adr.github.io/). Cada decisión documenta su contexto, los supuestos que la sustentan, la decisión adoptada y sus consecuencias — incluidas las decisiones rechazadas conscientemente, que valen tanto como las aceptadas.

| ADR | Título | Estado |
|---|---|---|
| [0001](0001-referencias-objectid-no-embebido.md) | Referencias (ObjectId) en lugar de documentos embebidos | Aceptada |
| [0002](0002-relacion-usuario-categoria-opcional.md) | La relación entre Usuario y Categoría es opcional | Aceptada |
| [0003](0003-migraciones-explicitas-mongodb.md) | Migraciones explícitas para cambios de esquema en MongoDB | Aceptada |
| [0004](0004-ahorro-compartido-pendiente.md) | Ahorro y gasto compartido (pendiente de decisión) | Pendiente |
| [0005](0005-documentacion-api-swagger.md) | Documentación de la API mediante Swagger/OpenAPI | Aceptada |
| [0006](0006-arquitectura-hexagonal-rechazada.md) | Arquitectura hexagonal | Rechazada |
| [0007](0007-firebase-auth-en-lugar-de-google-oauth.md) | Firebase Auth en lugar de Google OAuth puro | Aceptada |
| [0008](0008-spartan-ui-y-chartjs-para-angular.md) | spartan/ui + Tailwind y Chart.js para el frontend Angular | Reemplazada por 0010 |
| [0009](0009-react-native-expo-en-lugar-de-angular.md) | React Native con Expo reemplaza a Angular en el frontend | Aceptada |
| [0010](0010-nativewind-reusables-y-gifted-charts.md) | NativeWind + React Native Reusables y react-native-gifted-charts | Aceptada |
| [0011](0011-plataformas-y-presupuesto-de-publicacion.md) | La web es el único despliegue del MVP; Android e iOS en desarrollo | Aceptada |
| [0012](0012-sign-in-with-apple-como-segundo-proveedor.md) | Sign in with Apple como segundo proveedor de Firebase Auth | Pospuesta |
| [0013](0013-ampliacion-alcance-mvp-credito-deudas-presupuesto.md) | Ampliación del MVP: tarjetas de crédito, deudas y presupuesto | Aceptada |
| [0014](0014-modelo-tarjetas-deudas-y-flujo-de-caja.md) | Modelo de tarjetas, compras a cuotas y deudas; regla de flujo de caja | Aceptada |
| [0015](0015-recomendaciones-de-ahorro-por-reglas.md) | Recomendaciones de ahorro por reglas fijas dentro del MVP | Aceptada |
| [0016](0016-gestion-en-notion-y-github-projects.md) | El plan vive en Notion y la ejecución en GitHub Projects | Aceptada |
| [0017](0017-estructura-de-carpetas-del-frontend-por-capas.md) | Estructura de carpetas del frontend por capas | Aceptada |
| [0018](0018-interfaz-en-espanol-e-ingles-segun-el-dispositivo.md) | Interfaz en español e inglés según el idioma del dispositivo | Aceptada |
| [0019](0019-codigo-contrato-y-datos-en-ingles.md) | Código, contrato de la API y datos en inglés | Aceptada |
| [0020](0020-deuda-pendiente-y-datos-de-tarjeta-en-el-mvp.md) | Deuda pendiente y datos de tarjeta entran en el MVP | Aceptada |

## Cómo agregar una nueva ADR

1. Copiar el formato de cualquier archivo existente (Estado / Contexto / Supuestos / Decisión / Consecuencias).
2. Numerar de forma secuencial (`0015-...`).
3. Agregar la fila correspondiente a la tabla de arriba.
4. Un ADR nunca se edita para cambiar su decisión — si una decisión se revierte, se crea una ADR nueva que reemplaza a la anterior y se referencian mutuamente.
