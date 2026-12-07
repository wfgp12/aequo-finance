# ADR-0003: Los cambios de esquema en MongoDB requieren un script de migración explícito

## Estado
Aceptada

## Contexto
A diferencia de una base de datos relacional, donde un cambio de esquema se aplica mediante una migración formal (`ALTER TABLE`) que el motor de base de datos garantiza sobre todos los registros existentes, MongoDB no impone estructura a nivel de motor. Un documento creado antes de un cambio de esquema conserva su forma anterior hasta que algo lo modifique explícitamente, lo que puede producir errores en tiempo de ejecución si el código asume que un campo nuevo siempre está presente.

## Supuestos
- El proyecto no tendrá datos de producción hasta el primer despliegue con usuarios reales (módulo 5 de la EDT).
- Al ser un equipo de un solo desarrollador, no hay coordinación de múltiples personas que dependan de un proceso de migración automatizado y complejo; un script manual explícito es suficiente para el volumen de cambios esperado.

## Decisión
Todo cambio de esquema que agregue, elimine o modifique el significado de un campo en una colección existente con datos debe acompañarse de un script de migración explícito que actualice los documentos ya almacenados, y no únicamente del cambio en el esquema de Mongoose. Mientras el proyecto no tenga datos en producción, esta regla no aplica de forma retroactiva; entra en vigor a partir del primer despliegue con usuarios reales.

## Consecuencias
Cada cambio de esquema posterior al primer despliegue implica trabajo adicional de migración, pero evita datos inconsistentes silenciosos. Esta decisión debe recordarse activamente en el checklist de despliegue (paquete 5.1) a partir de la segunda iteración del sistema en producción.
