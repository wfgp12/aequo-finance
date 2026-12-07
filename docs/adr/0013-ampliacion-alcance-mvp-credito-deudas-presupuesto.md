# ADR-0013: Ampliación del alcance del MVP con tarjetas de crédito, deudas y presupuesto mensual

## Estado
Aceptada

## Contexto
El Charter (v1) dejaba fuera del MVP la gestión de tarjetas de crédito con cuotas y proyecciones, y el registro con tarjeta era solo un método de pago más. Mientras tanto, el control financiero del promotor en Numbers ("Presupuesto_v2") creció hasta cubrir:

- Compras con tarjeta diferidas a cuotas, con la tasa efectiva anual de cada tarjeta convertida a tasa mensual y la cuota calculada con el sistema de cuota fija.
- Cargos fijos mensuales por tarjeta (suscripciones) y el total a pagar de cada tarjeta en el mes.
- Proyección de las cuotas de cada tarjeta para los meses siguientes y el saldo pendiente.
- Préstamos recibidos de personas, con o sin intereses, que suman el dinero disponible pero no cuentan como ingreso propio, y abonos que reducen el saldo.
- Presupuesto mensual por concepto (presupuesto frente a real, obligaciones marcadas como pagadas, pendiente por pagar) y egresos agrupados por tipo.
- Indicadores del mes: ingreso neto, porcentaje ahorrado y porcentaje del ingreso comprometido.
- Configuración de salario fijo y aportes de seguridad social (salud, pensión, ARL) sobre una base de cotización.

Ese es justo el caso del actor secundario del Charter, y es lo que la app debe reemplazar para que el promotor deje la hoja de cálculo.

## Supuestos
- Llevar estas funciones al MVP alarga el proyecto. El Charter v2 estima cinco meses en lugar de tres, sujeto a la revisión del cronograma.
- El ciclo de vida sigue siendo incremental. Tarjetas, deudas y presupuesto entran como incrementos nuevos después de Registro y Reportes, de modo que si el tiempo no alcanza el recorte se hace por incremento completo y no a medias.
- La hoja de Numbers se usa como especificación de referencia de los cálculos (fórmulas de tasa mensual, cuota y proyección) y como fuente de datos reales para las pruebas.

## Decisión
El alcance del MVP se amplía con tres grupos de funciones: tarjetas de crédito (compras a cuotas con intereses, cargos fijos, total del mes, proyección y avances en efectivo), deudas (préstamos recibidos con o sin intereses y sus abonos) y presupuesto mensual (presupuesto por categoría, obligaciones fijas y pendiente por pagar), junto con los indicadores que hoy calcula la hoja. Los requisitos se agregan en la Especificación de Requisitos v2 como RF-24 a RF-45, sin renumerar los existentes.

Siguen fuera del alcance las alertas y recomendaciones interpretativas, las funciones compartidas entre usuarios (ADR-0004), la integración con bancos y el funcionamiento sin conexión.

## Consecuencias
- Se emiten nuevas versiones del Project Charter, la Especificación de Requisitos y el Análisis de Viabilidad, cada una con su control de cambios.
- El supuesto "el alcance del MVP no requiere ampliarse" del Charter v1 se cumplió solo hasta esta decisión. El cambio queda registrado como cambio de alcance aprobado, no como desviación.
- El modelo de datos crece con entidades nuevas (ADR-0014), lo que obliga a actualizar el diagrama de clases, el MER y los casos de uso.
- La EDT gana módulos nuevos y el cronograma se rehace. Esa actualización va en la siguiente fase, una vez confirmados los requisitos v2.
