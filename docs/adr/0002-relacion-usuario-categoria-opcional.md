# ADR-0002: La relación entre Usuario y Categoría es opcional, no obligatoria

## Estado
Aceptada

## Contexto
El modelo inicial definía toda Categoría como perteneciente obligatoriamente a un Usuario. Sin embargo, el sistema requiere categorías generales de respaldo (como "Otros", usada por RF-06 para la reasignación automática de transacciones cuya categoría personalizada fue eliminada) que no pertenecen a ningún usuario en particular, junto con categorías personales creadas por cada usuario.

## Supuestos
- Existirán categorías generales del sistema (ej. "Otros") independientes de cualquier usuario.
- Ningún caso de uso requiere identificar el "dueño" de una categoría por un mecanismo distinto al campo `usuarioId`.

## Decisión
La relación Usuario–Categoría se modela como opcional (0..1), no obligatoria (1). El atributo `esPredeterminada` en Categoría identifica explícitamente las categorías generales del sistema, en lugar de inferir ese estado a partir de la ausencia de un usuario asociado.

## Consecuencias
El esquema de Mongoose debe declarar el campo de referencia al usuario como no requerido (`required: false`). Toda consulta o lógica de negocio que dependa de si una categoría es personal o general debe verificar el campo `esPredeterminada` de forma explícita, y no asumir que la sola ausencia de usuario implica ese estado.
