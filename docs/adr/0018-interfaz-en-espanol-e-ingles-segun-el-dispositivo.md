# ADR-0018: Interfaz en español e inglés según el idioma del dispositivo

## Estado
Aceptada (2026-12-08) por el desarrollador como cambio de alcance. Issue del frontend #78.

## Contexto
Toda la interfaz está escrita en español, con los textos dentro de cada pantalla. El desarrollador pidió que la app se muestre en inglés o en español según el idioma del dispositivo (móvil) o del navegador (web). Ningún RF lo cubría; RNF-04 solo pide lenguaje sencillo.

## Decisión
- Requisito nuevo **RF-47 (número propuesto): la interfaz se muestra en español o en inglés según el idioma configurado en el dispositivo o el navegador; cualquier otro idioma usa español.**
- Los textos salen de un diccionario (`es` y `en`) con una función de traducción; el español es el idioma por defecto y el de las pruebas existentes.
- El idioma se lee con `expo-localization` (misma API en Android, iOS y web). Se sigue el idioma del dispositivo, no la ubicación.
- Fechas y nombres de meses se formatean en el idioma elegido; los montos siguen en pesos colombianos.
- Los mensajes que hoy vienen escritos del backend (`mensaje` de recomendaciones) se arman en el frontend a partir de `codigo` y `datos`. Los errores ya se traducen por `code`.
- Se implementa después del paso del código y del contrato a inglés (issue #76), y antes del módulo 7.

## Consecuencias
- Cambio de alcance: la Especificación de Requisitos (RF-47) y el Charter necesitan nueva versión con su control de cambios, y la EDT gana un paquete de frontend.
- Dependencias nuevas (`expo-localization` y, si hace falta, una librería de i18n) se confirman con el desarrollador al arrancar el paquete.
- Cada texto de la interfaz pasa al diccionario; las pruebas siguen en español salvo las que validen el inglés.
- RNF-04 aplica a los dos idiomas.

## Precisión (2026-12-16, aprobada por el desarrollador con los criterios de la segunda entrega)
- Recomendaciones de ahorro: en español se sigue mostrando el `message` del backend; el frontend arma a partir de `code` y `data` solo el texto en inglés.
- Para traducir las categorías del sistema, las respuestas de reportes por categoría, de comparación y la recomendación `CATEGORY_SPIKE` deben incluir `systemKey`. Si no llega, se muestra el `name` del backend.
