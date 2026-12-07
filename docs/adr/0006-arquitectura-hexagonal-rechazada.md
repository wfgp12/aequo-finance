# ADR-0006: Arquitectura hexagonal — rechazada para este proyecto

## Estado
Rechazada (evaluada y descartada conscientemente)

## Contexto
Se evaluó adoptar una arquitectura hexagonal (puertos y adaptadores) para desacoplar la lógica de dominio de la infraestructura de persistencia (MongoDB/Mongoose), como práctica habitual en proyectos que buscan portabilidad de motor de base de datos o alta testabilidad aislada de infraestructura. La arquitectura actual (Controller → Service → Mongoose) acopla los servicios directamente a Mongoose.

## Supuestos
- MongoDB Atlas es el motor de base de datos definitivo del proyecto, sin planes de migración a otro motor (ver ADR-0001).
- El dominio del sistema es mayormente CRUD, con un número acotado de reglas de negocio no triviales (agregación de reportes, recomendaciones de ahorro, cálculo de progreso, reasignación de categorías) — insuficiente para justificar la sobrecarga de puertos y adaptadores en cada acceso a datos.
- El desarrollador no tiene experiencia previa con este patrón; introducirlo suma directamente al riesgo ya identificado de curva de aprendizaje en tecnologías nuevas del stack (Matriz de Riesgos, riesgo #6).
- El cronograma ya muestra señales de posible subestimación (contraste entre la estimación PERT y el análisis de Puntos de Función); sumar complejidad arquitectónica no solicitada por ningún requisito constituye scope creep técnico (Matriz de Riesgos, riesgo #7).

## Decisión
No se adopta arquitectura hexagonal para este proyecto. Se mantiene la arquitectura modular por capas ya en uso en NestJS (Controller → Service → Mongoose), sin introducir interfaces de repositorio ni puertos/adaptadores adicionales.

## Consecuencias
La lógica de negocio permanece acoplada a Mongoose dentro de las clases de Servicio. Si en el futuro surge una necesidad real de portabilidad de motor de base de datos, o de testear la lógica de dominio completamente aislada de infraestructura, esta decisión debería revisitarse — en ese momento el costo de introducir hexagonal estaría justificado por un problema real y no por anticipación.
