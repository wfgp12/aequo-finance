# Recorrido de UX: Registrar movimiento

Fecha: 2026-12-24. Recorrido según `ui-no-slop/references/interaction.md` §1, en la web a 375 px, en modo oscuro, con la sesión de prueba y datos inventados. Es solo diagnóstico: cada cambio que se apruebe entra como paquete normal, con criterios y pruebas. No repite los hallazgos de `ux-review-2026-12-23.md`.

## Pasos actuales (egreso en efectivo, fecha de hoy)

1. «+» en la barra inferior.
2. «Registrar egreso».
3. Escribir el monto (el campo ya tiene el foco) y «Siguiente».
4. Tocar la categoría (avanza solo).
5. Tocar el método de pago (avanza solo).
6. Fecha: «Hoy» ya está elegida; «Siguiente».
7. Nota opcional y resumen; «Guardar».
8. Confirmación; «Listo».

Son 8 toques además de escribir el monto. Lo que funciona: el tipo lo fija el botón, el foco está en el monto, hay barra de avance, el resumen antes de guardar y el Inicio actualizado al volver.

## Problemas y propuesta

| # | Paso | Problema | Propuesta | Prioridad |
|---|------|----------|-----------|-----------|
| 1 | Todos | «✕» cierra y descarta lo escrito sin avisar | Preguntar antes de salir solo si ya hay algo escrito | Alta |
| 2 | 4 | Al volver con «Atrás», la categoría elegida no se ve marcada | Marcar la opción elegida en categoría y método | Media |
| 3 | 7 | Para corregir un dato hay que retroceder paso a paso | Tocar una fila del resumen lleva a ese paso y vuelve | Media |
| 4 | 6 | «Hoy» viene elegida y aun así pide un toque más | Avanzar al tocar la fecha, o dejar «Hoy» y cambiarla desde el resumen (quita un paso; cambia el orden de `CLAUDE.md` §5) | Media |
| 5 | 8 | Registrar varios gastos seguidos obliga a repetir «+» y «Registrar egreso» | Segundo botón «Registrar otro» | Media |
| 6 | 5 | El método de pago se elige siempre, aunque suele repetirse | Destacar el último usado (el dato debe venir del servidor, RNF-12) | Baja |
| 7 | 4 | Las categorías salen en orden alfabético, no por uso | Poner primero las más usadas (lo calcula el servidor) | Baja |
| 8 | Todos (web) | Recargar pierde lo escrito y vuelve al paso 1 | Conservar el paso y lo escrito al recargar | Baja |

## Sin comprobar

iPhone y Android (teclado, una sola mano), ingreso, pago con tarjeta de crédito, «Otra fecha», mala conexión, texto grande, lector de pantalla y teclado. El recorrido lo hizo un agente: no sustituye ver a una persona usándolo.
