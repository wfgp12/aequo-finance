# ADR-0007: Firebase Auth en lugar de Google OAuth puro

## Estado
Aceptada

## Contexto
El diseño original (Especificación de Requisitos, RF-01/RNF-01, y el diagrama de secuencia de login del Documento de Diseño Técnico) contemplaba un flujo de Google OAuth puro: el backend intercambia directamente el código de autorización con los endpoints de Google, recibe el token de acceso y los datos del usuario, y emite su propio JWT de sesión. Durante la configuración del entorno base (paquete 0.6.4), se decidió reemplazar esa integración directa por Firebase Authentication (con Google como proveedor de identidad dentro de Firebase).

## Supuestos
- El requisito funcional para el usuario no cambia: sigue iniciando sesión con su cuenta de Google (RF-01 se mantiene sin modificación en su redacción).
- Firebase Auth reduce la superficie de código propio para manejar el intercambio OAuth (el SDK de Firebase en el frontend absorbe ese flujo), a cambio de depender del SDK `firebase-admin` en el backend para verificar el token, una única vez por login.
- El ID Token de Firebase expira cada 1 hora por diseño; mantener la política de sesión de 24h de RNF-01 desacoplada de ese ciclo de vida requiere emitir un token de sesión propio, no reutilizar el de Firebase en cada request.

## Decisión
Se adopta Firebase Authentication como capa de autenticación, con Google como proveedor. El frontend usa el SDK de Firebase para autenticar al usuario y obtener un ID Token de Firebase; el backend verifica ese token **una sola vez, en el momento del login**, con `firebase-admin` (`verifyIdToken`), y a partir de ahí **emite y gestiona su propio JWT de sesión** (24h, según RNF-01), exactamente como estaba diseñado antes de este cambio. Firebase reemplaza únicamente el mecanismo de verificación de identidad inicial; no gestiona la sesión de la aplicación.

## Consecuencias
- El diagrama de secuencia de login y el diagrama de arquitectura del Documento de Diseño Técnico se actualizan: el participante "Google OAuth" pasa a ser "Firebase Auth", y el paso de intercambio de código de autorización se reemplaza por la verificación del ID Token — el resto del flujo (generación de JWT propio, retorno al frontend) no cambia.
- La dependencia `firebase-admin` se suma al stack del backend.
- Se elimina la necesidad de gestionar manualmente el endpoint de callback OAuth propio; Firebase lo absorbe del lado del frontend.
- El middleware de sesión del paquete 1.2 de la EDT sigue validando el JWT propio en cada request, sin cambios respecto al diseño original — solo cambia cómo se emite ese JWT la primera vez.
