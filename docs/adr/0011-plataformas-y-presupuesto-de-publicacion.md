# ADR-0011: La web es el único despliegue del MVP; Android e iOS se desarrollan sin publicarse

## Estado
Aceptada

## Contexto
Con React Native y Expo (ADR-0009) una sola base de código produce la versión web y las apps de Android e iOS. El Charter (v1) planteaba el proyecto con presupuesto nulo, y publicar en las tiendas no tiene capa gratuita:

- Google Play exige una cuenta de desarrollador con un pago único de US$25.
- Apple exige el Apple Developer Program, de US$99 al año, para publicar en la App Store, distribuir por TestFlight o instalar development builds firmados en un iPhone.

El promotor decide no asumir esos costos por ahora: el MVP se despliega solo en web, con diseño responsive, y las apps móviles se siguen construyendo y probando en desarrollo para que estén listas cuando haya presupuesto.

## Supuestos
- Expo permite revisar la app móvil durante el desarrollo sin cuentas de pago: Expo Go en un iPhone físico, el emulador de Android Studio, Expo Go en un dispositivo Android y builds de desarrollo de Android (APK), que se instalan sin pasar por Google Play.
- Expo Go solo incluye los módulos nativos del SDK de Expo. Lo que necesite código nativo propio, como el inicio de sesión nativo con Google, se prueba en un build de desarrollo de Android; en el iPhone no es posible sin la cuenta de Apple.
- La infraestructura (MongoDB Atlas, Render, Firebase Authentication, GitHub Pages y EAS Build para Android) se mantiene en capas gratuitas.

## Decisión
El único entregable desplegado del MVP es la aplicación web responsive, publicada en GitHub Pages. Las apps de Android e iOS se desarrollan desde la misma base de código y se prueban en Expo Go, en el emulador y con builds de desarrollo de Android, pero no se publican en Google Play ni en la App Store durante el MVP. Se mantiene la restricción de presupuesto nulo del Charter.

## Consecuencias
- Cada pantalla se revisa en tres lugares durante el desarrollo: el navegador (incluido el modo responsive de las herramientas de desarrollo), Expo Go en el iPhone y Android (emulador o teléfono).
- En Expo Go el inicio de sesión con Google no funciona. Para revisar en el iPhone las pantallas que requieren sesión se usará un mecanismo de sesión de prueba habilitado solo en desarrollo, que nunca se active en producción. El flujo de login completo se valida en web y en el build de desarrollo de Android. El mecanismo concreto se define en el diseño del módulo de Autenticación.
- Sign in with Apple, exigido por la App Store a las apps que usan login con Google, se pospone hasta que se decida publicar en iOS (ADR-0012).
- Publicar más adelante no requiere reescribir la app: basta con crear las cuentas de desarrollador, agregar Sign in with Apple, generar los builds de producción con EAS y cumplir los requisitos de privacidad de cada tienda. Esto queda como mejora para una fase posterior.
- Se descarta el riesgo de rechazo en la revisión de las tiendas dentro del MVP.
