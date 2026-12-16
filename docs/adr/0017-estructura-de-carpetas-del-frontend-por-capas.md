# ADR-0017: Estructura de carpetas del frontend por capas

## Estado
Aceptada (2026-12-08). Issue del frontend #75.

## Contexto
El frontend (`aequo-frontend`, Expo Router) se organizó por capas desde el inicio: pantallas en `app/`, piezas visuales en `components/<tema>/`, adaptadores de la API en `lib/api/` y el resto en `lib/`. Con el crecimiento de los módulos 1 a 6, `lib/` quedó plano con 38 archivos que mezclan hooks, utilidades de cada dominio, la sesión y utilidades generales, y en la raíz de `components/` quedaron componentes compartidos sueltos. El desarrollador señaló que eso dificulta leer el código a quien llegue nuevo.

## Decisión
Se mantienen las capas y cada una recibe su carpeta:

| Carpeta | Contenido |
|---|---|
| `app/` | Rutas de Expo Router (no se puede renombrar). Las rutas con subrutas usan `index.tsx` dentro de su carpeta (`app/prestamos/index.tsx`, `app/tarjetas/index.tsx`). |
| `components/ui/` | Componentes base (React Native Reusables). |
| `components/comunes/` | Componentes compartidos entre módulos (calendario, campo de monto, selectores). |
| `components/<modulo>/` | Piezas propias de un módulo (`movimientos`, `registro`, `tarjetas`, `prestamos`, `reportes`, `perfil`…). |
| `lib/api/` | Adaptadores de la API (patrón Adapter), sin React. |
| `lib/hooks/` | Hooks (`use-*.ts`). |
| `lib/dominio/` | Textos, mensajes de error y formatos propios de cada dominio (deudas, tarjetas, categorías, movimientos…). Sin cálculos financieros (RNF-11). |
| `lib/sesion/` | Sesión y autenticación (Firebase, Google, sesión de desarrollo). |
| `lib/utilidades/` | Utilidades generales (dinero, fechas, `cn`, tema). |

Se descartó organizar por módulo (`features/<modulo>/{api,hooks,components}`): es un cambio mayor y choca con la regla de mutación, que hoy muta todo `lib/`.

## Consecuencias
- Refactor sin cambio de comportamiento: se mueven archivos y rutas de import; ninguna aserción de las pruebas cambia.
- Se ajustan `stryker.config.json`, el paso de mutación del CI, `components.json`, el `CLAUDE.md` del frontend y el agente `implementador`.
- Excepción: `components/graficas/use-tema-grafica.ts` se queda junto a las gráficas porque solo lo usan ellas y es configuración visual; en `lib/` entraría a la mutación sin aportar.
- Archivos nuevos siguen esta tabla; un hook nuevo va en `lib/hooks/`, un componente usado por más de un módulo en `components/comunes/`.
