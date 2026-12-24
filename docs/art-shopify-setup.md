# Preparación de obras para Shopify

Este documento deja lista la estructura del paso 2 para `/arte`. La colección y
los productos todavía deben crearse o revisarse en el panel de Shopify; este
repositorio no tiene acceso de administración.

## Colección dedicada

- **Nombre propuesto:** Obras de Thomas Queta.
- **Handle requerido por el storefront:** `obras-thomas-queta`.
- **Tipo:** colección manual, para que el orden curatorial de las obras no
  dependa del título ni de la fecha de actualización.
- **Publicación:** incluir la colección en el canal Online Store y añadir solo
  productos que deban aparecer en `/arte`.
- **Etiqueta de producto:** asignar `wke-obra` a cada ficha de obra para que la
  ficha de producto use el diseño y datos específicos de arte incluso si se
  abre desde un enlace directo.
- **Productos ocultos:** no asignar la etiqueta técnica
  `nextjs-frontend-hidden` a las obras que deban mostrarse.

Al encontrar esta colección, `/arte` usa exclusivamente sus productos. Mientras
no exista, conserva como respaldo la búsqueda actual por colecciones con nombres
relacionados con arte; así el catálogo publicado no desaparece durante la
migración.

## Preparación de cada producto

Como modelo provisional, se asume una obra original única con venta directa en
Shopify. Antes de publicar cada ficha, confirmar y cargar:

- título aprobado por Thomas;
- descripción escrita o aprobada por él;
- imágenes reales de la obra, con texto alternativo descriptivo;
- precio en la moneda de la tienda;
- disponibilidad e inventario correctos;
- medidas, material o técnica cuando estén confirmados;
- año, edición, enmarcado, certificado y envío solo si esos datos aplican y
  están confirmados.

Para que la ficha de obra presente los datos estructurados sin inventarlos,
definir estos metafields opcionales en Shopify con namespace `wke`, tipo texto,
y acceso Storefront API `PUBLIC_READ`:

| Clave        | Etiqueta visible   |
| ------------ | ------------------ |
| `medium`     | Material o técnica |
| `dimensions` | Dimensiones        |
| `year`       | Año                |
| `work_type`  | Tipo de obra       |
| `edition`    | Edición            |
| `framing`    | Enmarcado          |

La ficha solo muestra los campos que tengan valor. El título y la descripción
siguen viniendo de los campos nativos del producto de Shopify.

Para originales irrepetibles, revisar en Shopify el seguimiento de inventario y
la opción de continuar vendiendo al agotarse. La recomendación provisional es
registrar la cantidad real disponible y no permitir ventas por encima de ella.
No publicar imágenes del Cuaderno de miradas como si fueran fotografías de una
obra.

## Pendiente antes de activar ventas

Confirmar el modelo de obras, moneda, cobertura y condiciones de envío, y los
datos que Thomas puede proporcionar. Después, crear la colección y cargar las
fichas en Shopify. El storefront ya da prioridad a la colección dedicada y
mantiene la integración existente de productos, fichas y carrito.
