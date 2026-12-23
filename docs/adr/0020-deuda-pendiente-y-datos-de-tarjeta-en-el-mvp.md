# ADR-0020: Deuda pendiente y datos de tarjeta entran en el MVP

## Estado
Aceptada (2026-12-23) por el desarrollador como cambio de alcance. Issues del backend #105 y #107, implementados en `develop` con el PR #111.

## Contexto
El módulo de tarjetas (RF-24 a RF-33) calcula las cuotas, el total del mes y la proyección de pagos, pero no guarda el cupo, el día de corte ni el día de pago, y no dice cuánto debe el usuario en total. Para el Inicio del front hacía falta una cifra de deuda pendiente que sumara tarjetas y préstamos. Ningún RF lo cubría, el Charter v2.1 no lo nombraba entre las exclusiones y decía que el alcance no necesitaba más ampliaciones.

Opciones:
1. **Dejarlo para una fase posterior.** El alcance del MVP queda como estaba, pero el Inicio no muestra cuánto se debe, y el usuario tiene que sumar a mano la proyección de cada tarjeta y el saldo de cada préstamo.
2. **Calcularlo solo en el frontend con lo que ya existe.** No hay cambio de contrato, pero no hay cupo ni día de pago que guardar, y la regla de la deuda se repetiría en el cliente, en contra de RNF-11 (los cálculos financieros van en el backend).
3. **Agregarlo al MVP como un requisito nuevo, con los datos guardados en la tarjeta y los cálculos en el backend.**

## Decisión
Se toma la opción 3:
- Requisito nuevo **RF-48: el usuario registra el cupo, el día de corte y el día de pago de cada tarjeta, y consulta la deuda pendiente de cada tarjeta, su cupo disponible estimado, su próximo pago y la deuda pendiente total de tarjetas y préstamos.**
- `cards` gana `creditLimit`, `cutoffDay` y `paymentDay`, los tres opcionales, para que las tarjetas existentes sigan siendo válidas. `cutoffDay` es solo informativo: no cambia en qué mes cae una compra ni sus cuotas.
- La deuda pendiente (`totalDebt`), el cupo disponible (`availableCredit`) y el próximo pago (`nextPayment`) no se guardan: se calculan al consultar. El resumen sale de `GET /debt-summary` (`cards`, `loans`, `total`), en un módulo nuevo `debt-summary`.
- La deuda es deuda comprometida, no lo que costaría saldarla hoy: la de tarjetas incluye los intereses de las cuotas futuras. Por eso el cupo disponible se rotula como estimado.

## Consecuencias
- Especificación de Requisitos, Charter y Análisis de Viabilidad pasan a la versión 2.2 con su control de cambios. El Diseño Técnico y el modelo lógico muestran los campos nuevos de `cards`.
- El detalle del contrato (reglas de `totalDebt` y `nextPayment`, validaciones y errores) vive en Swagger (`/api/docs`, tags `debt-summary` y `cards`); los criterios de aceptación, en `criteria/08-card-debt.md` del backend.
- Costo conocido: una cuota de un mes anterior que no se pagó deja de contarse al cambiar de mes.
- El supuesto del Charter («el alcance no requiere nuevas ampliaciones») se mantiene, ahora sobre la versión 2.2. Una ampliación más necesitaría su propio ADR.
