# ADR-0014: Modelo de datos para tarjetas, compras a cuotas y deudas, y regla de flujo de caja

## Estado
Aceptada

## Contexto
La ampliación de alcance (ADR-0013) introduce dinero que entra o sale sin ser ingreso o gasto propio del mes: una compra con tarjeta no sale del bolsillo el día de la compra, un préstamo recibido es dinero disponible pero no ingreso, y un abono a una deuda sale del bolsillo pero no es consumo. Si todo se guarda como Transacción sin distinguirlo, el balance y los reportes cuentan dos veces el mismo gasto: una al comprar con la tarjeta y otra al pagarla.

La hoja de Numbers resuelve esto con hojas separadas (Créditos y Deudas) y reglas dentro de las fórmulas, y esas reglas ya muestran fallas que la app debe evitar:

- La tasa de Sistecrédito no se aplica porque el nombre está escrito distinto en las hojas Tasas y Créditos.
- La fila "Préstamos recibidos" quedó con la etiqueta de prestaciones, y el ingreso neto termina sumando los préstamos, a pesar de que la intención era mantenerlos aparte.
- El pago de una tarjeta se registra en la categoría "Tarjetas", así que el reporte por categoría muestra "Tarjetas" en lugar de lo que realmente se compró.

## Supuestos
- Se mantiene ADR-0001: colecciones independientes con referencias por ObjectId.
- Los montos están en pesos colombianos. Los cálculos de cuota e interés se hacen con precisión completa y se redondean al peso al mostrarse.
- La tasa de una tarjeta puede cambiar con el tiempo, y ese cambio no debe recalcular las compras ya hechas.

## Decisión
Se agregan cuatro colecciones nuevas, cada una con referencia al Usuario:

- **TarjetaCredito**: nombre, tasa efectiva anual vigente y si las compras a una cuota se difieren sin intereses.
- **CompraCredito**: tarjeta, descripción, categoría, valor, número de cuotas, mes del primer pago, tipo (compra o avance en efectivo) y una copia de la tasa vigente al momento de la compra. La tasa mensual se calcula como (1 + EA)^(1/12) − 1 y la cuota como V · i / (1 − (1 + i)^(−n)), o V / n cuando la tasa es cero.
- **CargoRecurrente**: descripción, valor, tarjeta asociada y si está activo.
- **Deuda**: acreedor (texto libre), tipo de interés (sin interés, tasa o monto fijo), su valor y estado. El monto prestado y lo abonado no se guardan: se calculan a partir de las transacciones asociadas.

La Transacción existente gana una clasificación de flujo (ordinario, dinero recibido por préstamo o avance, abono a deuda o pago de tarjeta) y referencias opcionales a Deuda o TarjetaCredito. A partir de ahí se aplica una regla de flujo de caja:

- El balance del mes cuenta solo el dinero que entra o sale de verdad: ingresos y egresos ordinarios, pagos de tarjeta y abonos a deudas.
- El ingreso propio (base del porcentaje de ahorro y del porcentaje comprometido) excluye los préstamos recibidos y los avances en efectivo, que se muestran aparte como dinero recibido.
- El reporte de gasto por categoría cuenta las compras con tarjeta por su categoría y valor en el mes de la compra, y excluye los pagos de tarjeta para no contar dos veces el mismo gasto.
- La proyección de cada tarjeta suma, por mes, las cuotas vigentes y los cargos recurrentes activos.

## Consecuencias
- El diagrama de clases y el MER se actualizan con las cuatro colecciones nuevas y los campos nuevos de Transacción.
- Como las tarjetas y deudas son entidades y no texto libre, desaparece el error de nombres escritos distinto que hoy afecta a la hoja.
- Los cálculos de cuota, proyección y saldo viven en el backend y se cubren con pruebas unitarias usando como casos de referencia los valores de la hoja de Numbers (por ejemplo, la compra "Televisor" de $1.254.700 a 12 cuotas con tasa E.A. de 29,21%).
- En la app no existen categorías de egreso "Tarjetas" ni "Deudas" como en la hoja de cálculo; ese papel lo cumple la clasificación de flujo de la Transacción.
- Aceptada por el promotor el 15 de octubre de 2026: la compra con tarjeta cuenta en la categoría del mes en que se hace, y afecta el balance cuando se paga la tarjeta, normalmente el mes siguiente.
