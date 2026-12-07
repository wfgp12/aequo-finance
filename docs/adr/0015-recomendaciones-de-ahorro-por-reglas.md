# ADR-0015: Recomendaciones de ahorro por reglas fijas dentro del MVP

## Estado
Aceptada (2026-12-01). Reemplaza, solo en lo relativo a las recomendaciones de ahorro, la exclusión que reafirmó [ADR-0013](0013-ampliacion-alcance-mvp-credito-deudas-presupuesto.md); el resto de esa decisión no cambia.

## Contexto
La EDT trae el subpaquete 4.2 "Recomendaciones (análisis estático)" (4.2.1 lógica de reglas y 4.2.2 endpoint), pero el Project Charter y el Análisis de Viabilidad dejaban fuera de la primera versión las "alertas y recomendaciones interpretativas de ahorro", ADR-0013 lo repitió y la Especificación de Requisitos no tiene ningún RF para ellas. Por esa contradicción el subpaquete quedó sin hacer cuando se cerró el resto del módulo de Ahorro.

## Supuestos
- Los datos que usan las reglas ya existen: ingreso propio y egresos del mes, meta de ahorro y gasto por categoría.
- Son reglas deterministas escritas en el backend (RNF-11), sin inteligencia artificial ni servicios externos.

## Decisión
Se implementan en el MVP como requisito nuevo **RF-46: el usuario recibe recomendaciones sobre su ahorro del mes consultado**, calculadas al consultar y sin guardarse.

| Regla | Cuándo aparece |
|---|---|
| Sin meta | El usuario no definió meta de ahorro ese mes |
| Gastas más de lo que ganas | Los egresos superan el ingreso propio, habiendo ingresos |
| Meta en riesgo | Lo que queda después de los egresos no cubre la meta |
| Categoría disparada | El gasto de una categoría va 30 % o más por encima del mes anterior |
| Meta cubierta | Lo que queda después de los egresos alcanza para la meta |

- Si varias categorías se disparan, solo se muestra la de mayor aumento en pesos.
- Si los egresos superan el ingreso, no se muestra además "meta en riesgo".
- Quedan fuera el porcentaje del ingreso comprometido y el presupuesto (módulo 7).

Los detalles (mensajes, casos límite y contrato de la API) se fijan en los criterios de aceptación de 4.2.1 y 4.2.2.

## Consecuencias
- Cambio de alcance aprobado: el Project Charter, la Especificación de Requisitos (RF-46) y el Análisis de Viabilidad necesitan nueva versión con su control de cambios.
- La EDT gana un paquete de frontend (4.2.3) para mostrar las recomendaciones.
- Las alertas (notificaciones) siguen fuera del alcance.
