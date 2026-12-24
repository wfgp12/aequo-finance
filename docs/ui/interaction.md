# Cómo se comporta la interfaz de Aequo

Reglas de interacción para la app móvil y su versión web. Las leen quienes construyen y revisan pantallas.

Adaptado de las [Web Interface Guidelines de Vercel](https://github.com/vercel-labs/web-interface-guidelines) (licencia MIT), a través de la guía `interaction.md` de la skill `ui-no-slop`.

## 1. Móvil y web

### Formularios
- Todo campo tiene una etiqueta visible; el placeholder es solo un ejemplo.
- Teclado y tipo de campo acordes al dato (montos, porcentajes, días). Se puede pegar.
- Lo opcional u obligatorio se marca igual en todas las pantallas.
- El error aparece junto a su campo y dice cómo corregirlo. Al enviar, el foco va al primero. Lo escrito no se pierde.
- El botón de guardar sigue activo hasta que empieza la petición; luego muestra progreso e ignora toques repetidos.
- Avisar antes de salir con cambios sin guardar.

### Acciones y respuesta
- Toda acción tiene respuesta visible. Lo que tarda muestra progreso sin mover el resto de la pantalla.
- Eliminar pide confirmación o se puede deshacer (deshacer es mejor cuando se pueda).
- Una petición que falla ofrece reintentar y conserva los datos.
- Nunca se muestran valores internos (claves, enums, códigos).

### Accesibilidad
- Los botones que solo tienen ícono llevan nombre accesible; los íconos decorativos se ocultan al lector de pantalla.
- Títulos, botones, enlaces y campos usan su rol nativo.
- Se anuncian los cambios que el usuario no provocó moviendo el foco (mensajes, validación, resultados).
- El color nunca es la única señal. El texto puede crecer sin cortar contenido.
- Al abrir un diálogo, el foco entra; al cerrarlo, vuelve a donde estaba.

### Toque
- Todo gesto (deslizar, arrastrar, mantener) tiene además un botón.
- El contenido respeta la muesca y las barras del sistema, y el teclado no tapa el campo activo.

### Contenido y formatos
- Fechas, números y moneda usan el formateador de la plataforma según el idioma, nunca formatos hechos a mano.
- Los textos largos se ajustan o se cortan a propósito, con forma de leerlos completos.
- Las listas largas cargan por partes.
- Las animaciones se pueden interrumpir y respetan la opción de reducir movimiento.

## 2. Solo web

- La navegación usa enlaces con dirección, para poder abrir en otra pestaña. Un `View` con `onPress` no es ni enlace ni botón.
- Filtros, pestañas y paneles abiertos viven en la URL: recargar, volver atrás y compartir los conservan.
- Todo funciona con el teclado, en orden lógico. El foco se ve con `:focus-visible`, no se quita sin reemplazo y no queda tapado por una barra fija.
- Nunca se desactiva el zoom.
- Solo se animan `transform` y `opacity`, nunca `transition: all`.
- El desplazamiento dentro de un diálogo o panel lateral no arrastra la página de atrás.
- El tema oscuro declara `color-scheme`, para que los controles y las barras de desplazamiento coincidan.
- La exportación estática no deja en la página fechas del día en que se compiló.

## 3. Propias de Aequo

- Los campos de texto usan `components/ui/input.tsx` (corrige el placeholder en iOS).
- En el registro, en hojas y en diálogos, el contenido sube con el teclado; tocar fuera del monto lo oculta.
- Las hojas entran con fundido del fondo y deslizamiento desde abajo, y se cierran al tocar fuera (menos mientras guardan y en las confirmaciones de eliminar).
- Tocar la vista en la que ya se está no la vuelve a cargar (`NavLink`).
- La sesión de prueba no ofrece acciones de cuenta.
- Guardar un registro se confirma con la marca de éxito.
- Las cifras llegan calculadas del servidor; la app solo las formatea y redondea al peso.

## 4. En la revisión

Se reporta `archivo:línea` y la regla. Es `blocks` si impide terminar la tarea, pierde datos o deja por fuera a quien usa teclado o lector de pantalla; en los demás casos, `should`. Lo que un linter puede comprobar (etiquetas, roles, contraste) va en el CI, no en la revisión manual.
