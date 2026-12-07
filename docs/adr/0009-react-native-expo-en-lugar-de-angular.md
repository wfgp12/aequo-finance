# ADR-0009: React Native con Expo reemplaza a Angular en el frontend

## Estado
Aceptada

## Contexto
El Project Charter (v1) y el Análisis de Viabilidad definían el frontend como una aplicación web en Angular con diseño responsive, y dejaban las aplicaciones móviles nativas fuera del alcance. La elección de Angular respondía a un objetivo de aprendizaje, y el propio Charter registraba como riesgo que usar una tecnología no dominada podía alargar el desarrollo frente a React, el stack de mayor dominio del promotor.

Antes de empezar a codificar el frontend (solo existe el scaffold inicial de `aequo-frontend`), el promotor decide que Aequo debe llegar también a Android e iOS. El uso real que se busca reemplazar, una hoja de cálculo en Numbers alimentada desde el iPhone mediante atajos, ocurre sobre todo en el teléfono. Mantener Angular implicaría construir más adelante una segunda aplicación móvil y sostener dos bases de código de interfaz.

## Supuestos
- Una sola base de código en React Native, con Expo y React Native Web, puede producir la versión web, la app de Android y la app de iOS con un esfuerzo menor que mantener una web en Angular y una app móvil aparte.
- La experiencia del promotor en React reduce la curva de aprendizaje. Lo nuevo es el entorno móvil (navegación, módulos nativos, builds y publicación), no el modelo de componentes.
- El promotor no tiene Mac. Expo Go en un iPhone físico basta para ver la interfaz durante el desarrollo; los módulos nativos que Expo Go no incluye (como el inicio de sesión nativo con Google) se prueban con un build de desarrollo de Android. En el iPhone, instalar un build propio exige la cuenta paga de Apple, que se pospone (ADR-0011).
- Android se prueba con el emulador de Android Studio y con un dispositivo físico.

## Decisión
El frontend se desarrolla con React Native sobre Expo (flujo gestionado, Expo Router para la navegación y TypeScript), en el mismo repositorio `aequo-frontend`. La versión web se genera desde el mismo código con React Native Web y se sigue publicando como sitio estático en GitHub Pages. Las apps de Android e iOS se desarrollan y prueban con Expo Go y builds de desarrollo; su publicación en tiendas se pospone (ADR-0011).

El backend (NestJS, MongoDB Atlas, Render) no cambia; el contrato sigue siendo la API REST documentada con Swagger (ADR-0005), y el patrón Adapter para consumirla se mantiene.

## Consecuencias
- El scaffold Angular de `aequo-frontend` se reemplaza por un proyecto Expo en una rama `feature/` siguiendo GitFlow. Se conservan la configuración de CI, SonarCloud, Conventional Commits y CONTRIBUTING.md, ajustando los comandos de build y pruebas.
- Las pruebas del frontend pasan de Jasmine/Karma a Jest (preset `jest-expo`) con React Native Testing Library. La meta de cobertura del 60% del Plan de Calidad se mantiene.
- Las librerías de UI y gráficas elegidas para Angular quedan sin efecto (ADR-0008) y se reemplazan según ADR-0010.
- Publicar en las tiendas tiene costo y exige requisitos propios de cada plataforma. Para mantener el presupuesto nulo, el MVP se despliega solo en web y las apps móviles quedan en desarrollo (ADR-0011); el login con Apple que exige la App Store se pospone (ADR-0012).
- La versión web es el entregable desplegado del MVP, pero se construye con componentes de React Native. Es probable que algunas vistas de escritorio (reportes con varias gráficas) se vean menos pulidas que en un framework web puro; se acepta ese costo a cambio de una sola base de código.
- Se actualizan el Project Charter, la Especificación de Requisitos (RNF-05 y RNF-07), el Análisis de Viabilidad y, en la siguiente fase, el Documento de Diseño Técnico, la EDT, su diccionario y el cronograma.
