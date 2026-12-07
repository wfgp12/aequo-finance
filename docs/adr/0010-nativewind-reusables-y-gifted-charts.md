# ADR-0010: NativeWind + React Native Reusables y react-native-gifted-charts como base de la interfaz

## Estado
Aceptada (reemplaza a [ADR-0008](0008-spartan-ui-y-chartjs-para-angular.md))

## Contexto
Con el cambio a React Native (ADR-0009) se necesitan una librería de componentes y una de gráficas que funcionen en Android, iOS y web desde el mismo código. Los criterios son los mismos que llevaron a ADR-0008: componentes accesibles que se puedan adaptar a la paleta del proyecto (#FFFFFF, #FFD300, #757B81, #262B32, #090C11) y al modo oscuro del sistema, y gráficas de barras, circulares y de línea de tiempo (RF-17, RF-18, RF-19).

## Supuestos
- NativeWind lleva las clases de Tailwind a React Native, así que la paleta y los tokens ya definidos en Figma se trasladan casi sin cambios.
- React Native Reusables es el equivalente de shadcn/ui para React Native: los componentes se copian al repositorio con un CLI y quedan bajo control del proyecto, igual que se pensaba hacer con spartan/ui.
- react-native-gifted-charts cubre barras, circulares (incluida la variante dona) y línea, y se dibuja con `react-native-svg`, que Expo soporta también en web.

## Decisión
La interfaz usa NativeWind (Tailwind) como sistema de estilos y React Native Reusables como base de componentes. Las gráficas se hacen con react-native-gifted-charts.

## Consecuencias
- Antes de construir el módulo de Reportes se hace una prueba corta de las tres gráficas en web, Android e iOS. Si en web el resultado no es aceptable, la alternativa es aislar las gráficas detrás de un componente propio y usar en web una librería distinta (por ejemplo, su versión para React, react-gifted-charts) sin tocar el resto de la app.
- El modo oscuro se maneja con las variables de color de NativeWind, siguiendo la regla ya decidida de respetar el tema del sistema.
- Aceptada por el promotor el 15 de octubre de 2026, con la condición de que las librerías sean seguras de usar: se revisan con `npm audit` en CI y se fijan sus versiones en `package.json`. La prueba de gráficas del paquete 3.2.1 sigue siendo el punto de control para la versión web.
