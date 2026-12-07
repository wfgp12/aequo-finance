# ADR-0005: Documentación de la API mediante Swagger/OpenAPI generado desde el código

## Estado
Aceptada

## Contexto
A diferencia de la arquitectura, el modelo de datos o los casos de uso, el contrato de la API (endpoints, métodos, payloads) cambia con alta frecuencia durante el desarrollo, a medida que se agregan o ajustan funcionalidades. Mantener esa especificación como una tabla en un documento de diseño estático implica el riesgo real de que quede desactualizada desde el primer cambio de código, sin ninguna garantía de sincronización entre el documento y la implementación real.

## Supuestos
- El contrato de la API cambiará con frecuencia durante el desarrollo del MVP.
- NestJS con `@nestjs/swagger` está disponible y no impone sobrecarga significativa de configuración.
- No hay consumidores externos de la API que dependan de una documentación estática versionada aparte del propio código (el único consumidor es `aequo-frontend`, desarrollado en paralelo por el mismo equipo).

## Decisión
La documentación de los endpoints del backend se genera con Swagger/OpenAPI mediante el paquete `@nestjs/swagger`, a partir de decoradores en los controladores y DTOs del código fuente, y se expone como documentación interactiva en una ruta del propio backend (por ejemplo, `/api/docs`). No se mantiene un documento de Word ni ninguna otra copia estática del contrato de API como fuente de verdad.

## Consecuencias
La documentación de la API queda siempre sincronizada con el código, ya que se genera a partir de él en cada despliegue, y además permite probar los endpoints de forma interactiva sin herramientas adicionales. Como contrapartida, requiere disciplina para decorar correctamente cada controlador y DTO a medida que se desarrollan; un endpoint sin decorar simplemente no aparece documentado, sin ninguna alerta que lo señale.
