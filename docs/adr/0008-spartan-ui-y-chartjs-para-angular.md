# ADR-0008: spartan/ui + Tailwind y Chart.js como base del frontend Angular

## Estado
Reemplazada por [ADR-0010](0010-nativewind-reusables-y-gifted-charts.md)

## Contexto
Durante la fase de diseño de la interfaz (wireframes en Figma, "Aequo — Design System") se eligieron las librerías base del frontend Angular: una librería de componentes accesibles que se pudiera personalizar con la paleta del proyecto y una librería de gráficos que cubriera barras, circulares y línea de tiempo (RF-17, RF-18, RF-19). La decisión se tomó y se dio por cerrada, pero no quedó registrada como ADR en ese momento. Se registra ahora para que el historial quede completo, ya que el cambio de framework (ADR-0009) la deja sin efecto antes de implementarse.

## Supuestos
- El frontend se construye en Angular y se despliega como aplicación web estática.
- spartan/ui (port de shadcn/ui para Angular) permite copiar los componentes al repositorio y adaptarlos a la paleta sin depender de un tema cerrado.
- Chart.js, a través de ng2-charts, cubre los tres tipos de gráfica que piden los requisitos.

## Decisión
El frontend usa spartan/ui con Tailwind CSS como base de componentes y Chart.js (vía ng2-charts) para las gráficas.

## Consecuencias
- La decisión no llegó a implementarse: el scaffold de `aequo-frontend` solo alcanzó a incluir Tailwind.
- Al cambiar el framework a React Native (ADR-0009), ninguna de las dos librerías aplica, porque ambas dependen de Angular y del DOM del navegador. La elección equivalente para React Native se documenta en ADR-0010, que conserva la misma idea: componentes estilo shadcn que se copian al repositorio y se estilizan con Tailwind.
