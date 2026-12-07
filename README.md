# Aequo: el equilibrio de tus finanzas personales

Aequo es una aplicación de finanzas personales para web, Android e iOS, pensada para
personas sin conocimientos contables y para quienes ya llevan sus cuentas a mano en una
hoja de cálculo. Maneja ingresos y egresos, categorías, reportes, metas de ahorro, tarjetas
de crédito con compras a cuotas, deudas con personas y presupuesto mensual.

Este repositorio reúne la documentación del proyecto y enlaza el código como submódulos.

| Carpeta | Contenido |
|---|---|
| [`docs/`](docs) | Acta del proyecto, análisis de viabilidad, especificación de requisitos, documento de diseño técnico, planificación (EDT, interesados, riesgos), plan de calidad y comunicaciones, cronograma y diagramas |
| [`docs/adr/`](docs/adr) | Decisiones de arquitectura (ADR) |
| [`backend/`](https://github.com/wfgp12/aequo-backend) | API REST en NestJS + MongoDB (submódulo) |
| [`frontend/`](https://github.com/wfgp12/aequo-frontend) | App en React Native con Expo (submódulo) |

## Clonar con el código

```bash
git clone --recurse-submodules https://github.com/wfgp12/aequo-finance.git
```

Si ya lo clonaste sin submódulos:

```bash
git submodule update --init
```

Los submódulos apuntan a la rama `develop` de cada repositorio. Para traer lo último:

```bash
git submodule update --remote
```

## Cómo se construye

El proyecto sigue una planeación previa (acta, requisitos, dominio, arquitectura, ADR y
EDT) y se desarrolla con un arquitecto y subagentes de Claude Code por repositorio: un
tester que escribe criterios y pruebas en su propio worktree sin ver la implementación, un
implementador que escribe el código hasta que pasen, y un revisor de solo lectura. Cada PR
pasa por lint, pruebas, cobertura, pruebas de mutación con Stryker y SonarCloud.

El flujo completo está publicado como skills reutilizables en
[flujo-proyectos-agentes](https://github.com/wfgp12/flujo-proyectos-agentes).

## Autor

Wilhen Ferney Gutierrez Pabon ([@wfgp12](https://github.com/wfgp12))
