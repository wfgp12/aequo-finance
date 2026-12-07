# ADR-0012: Sign in with Apple como segundo proveedor de Firebase Authentication

## Estado
Pospuesta hasta la publicación en la App Store (ver [ADR-0011](0011-plataformas-y-presupuesto-de-publicacion.md))

## Contexto
RF-01 define el inicio de sesión con la cuenta de Google, implementado con Firebase Authentication (ADR-0007). La guía 4.8 de revisión de la App Store establece que una app que usa un servicio de inicio de sesión de terceros (Google Sign-In, entre otros) para la cuenta principal debe ofrecer también una opción equivalente que limite los datos a nombre y correo, permita ocultar el correo y no rastree al usuario con fines publicitarios sin su consentimiento. Sign in with Apple cumple esas condiciones. Sin ella, la app de iOS sería rechazada.

Según ADR-0011, en el MVP la app de iOS no se publica, así que esta exigencia todavía no aplica.

## Supuestos
- Firebase Authentication soporta Apple como proveedor, así que el backend seguirá recibiendo el mismo tipo de token (ID Token de Firebase) sin importar el proveedor.
- Agregar un proveedor en Firebase no obliga a cambiar el modelo de datos, siempre que el backend identifique al usuario por el UID de Firebase y no por el correo.

## Decisión
En el MVP el inicio de sesión se mantiene solo con Google. Sign in with Apple se agregará como segundo proveedor de Firebase Authentication antes de enviar la app de iOS a revisión, disponible en las tres plataformas y, en iOS, con al menos la misma visibilidad que el botón de Google. El flujo del backend de ADR-0007 no cambia.

## Consecuencias
- RF-01 se mantiene con su redacción original (solo Google).
- Desde ahora el backend identifica al usuario por el UID de Firebase, no por el correo, porque Apple puede entregar un correo de reenvío privado. Así, agregar Apple más adelante no exige migrar datos.
- Cuando se implemente, eliminar la cuenta (RF-04) también debe revocar el token de Apple, como piden las guías de la App Store.
- Se agrega a las mejoras para fases posteriores, junto con la publicación en tiendas.
