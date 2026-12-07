# ADR-0004: Extensibilidad futura — ahorro y gasto compartido (pendiente de decisión)

## Estado
Pendiente — no decidida, documentada como referencia

## Contexto
Entre las mejoras futuras identificadas para el proyecto (planes de suscripción, integración con apps bancarias y wallets, estimado de cierre de tarjeta de crédito, panel administrativo, alertas y recomendaciones automáticas), la mayoría son aditivas: se implementan como colecciones o campos nuevos sin modificar el modelo actual, gracias a que MongoDB permite crecer por colecciones independientes. La excepción es el ahorro o gasto compartido entre varios usuarios (pareja, familia): el modelo actual define Transacción y MetaAhorro como propiedad exclusiva de un único Usuario (ver ADR-0001), lo cual es incompatible con un registro cuyo dueño sea un grupo de usuarios.

## Supuestos
- El ahorro/gasto compartido no forma parte del alcance del MVP ni tiene fecha definida de implementación.
- El modelo de propiedad individual estricta seguirá vigente mientras esta decisión no se tome.

## Decisión
No se adopta ninguna decisión de diseño ahora, dado que la funcionalidad está fuera del alcance del MVP. Se documenta como referencia que, de implementarse, requeriría introducir un concepto nuevo de propiedad grupal (por ejemplo, una colección `Hogar` o `Grupo`) y decidir si las transacciones compartidas pasan a pertenecer a ese grupo en lugar de a un usuario individual, o si se modela como una relación adicional de "visibilidad compartida" sobre transacciones que siguen perteneciendo a un usuario.

## Consecuencias
Mientras esta decisión no se tome, el modelo actual (propiedad individual estricta) se mantiene sin cambios. Si en el futuro se prioriza esta mejora, deberá evaluarse como un cambio de diseño estructural — no como una extensión aditiva — y podría requerir una migración de datos sobre las transacciones y metas ya existentes.
