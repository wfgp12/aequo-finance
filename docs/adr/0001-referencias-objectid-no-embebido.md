# ADR-0001: Referencias (ObjectId) en lugar de documentos embebidos

## Estado
Aceptada

## Contexto
MongoDB no impone integridad referencial ni JOINs como una base de datos relacional; cada relación del modelo de clases (Usuario–Transacción, Usuario–Categoría, Categoría–Transacción, Usuario–MetaAhorro) debe decidirse explícitamente entre embeber el subdocumento o referenciarlo mediante su ObjectId.

## Supuestos
- MongoDB Atlas es el motor de base de datos definitivo del proyecto; no se contempla migración a un motor relacional.
- El volumen de datos por usuario es bajo (uso personal y de círculo cercano), por lo que las consultas con múltiples referencias no representan un problema de rendimiento crítico para el MVP.

## Decisión
Se referencian todas las relaciones del modelo mediante ObjectId, en lugar de embeber subdocumentos. Transacción, Categoría y MetaAhorro son colecciones independientes que almacenan el ObjectId del Usuario (cuando aplica) o de la Categoría relacionada.

## Consecuencias
Las colecciones pueden crecer de forma independiente sin el límite de 16MB por documento de MongoDB, y las consultas que no requieren el historial completo de transacciones no cargan datos innecesarios. Como contrapartida, las consultas que sí requieren datos relacionados necesitan una operación de agregación (`$lookup`) o una segunda consulta desde el backend, en lugar de venir incluidas en un único documento.
