# Imágenes necesarias — Tienda (`/tienda`)

Inventario visual del catálogo de la tienda. Cada sección empieza con su listado y luego detalla las imágenes necesarias. En la página actual hay una foto editorial fija y una imagen de catálogo por cada producto.

## Catálogo — Listado de productos

### Listado de imágenes

- Una imagen principal real por cada producto publicado en Shopify. El número de imágenes depende del catálogo y de sus productos activos.

### Ficha por producto

- **Qué debe llevar:** el producto real que se vende, visible completo y fácil de reconocer. En preparaciones embotelladas, conservar el envase y la etiqueta reales; en artesanías, mostrar la pieza auténtica; en plantas, representar la especie real.
- **Estilo:** fotografía de producto clara, con luz natural y fondo sencillo y cálido. Evitar añadir objetos que puedan confundirse con parte del producto o incluir texto promocional dentro de la foto.
- **Origen:** imagen destacada del producto en Shopify. El nombre del archivo lo define la ficha real del producto; no sustituir la integración ni usar una imagen genérica para varios productos.
- **Tamaño recomendado:** 1600 × 1600 px.
- **Relación:** 1:1 cuadrada. La cuadrícula muestra las imágenes en un marco cuadrado y las ajusta con `contain` para que el producto se vea completo. En vista de lista también puede aparecer en un marco 4:3 en móvil.
- **Variantes:** usar la imagen destacada representativa del producto. Las fotos adicionales y específicas de cada variante corresponden a la ficha de producto y se documentarán aparte.
- **Estado actual:** con Shopify activo, la tienda usa `featuredImage` del producto. En modo de vista previa aparecen iconos ilustrativos en lugar de fotografías; son marcadores temporales, no imágenes finales.

Las categorías (Riegos medicinales, Artesanías, Plantas aromáticas, Kénene en gotas y Arte y creación) se muestran como filtros con iconos; no necesitan fotos de categoría.

## Más allá del catálogo — Artesanía

### Listado de imágenes

- `tienda-detalle-tejido.webp` — detalle de un canasto o tejido artesanal.

### Ficha de imagen: `tienda-detalle-tejido.webp`

- **Qué debe llevar:** detalle cercano de un canasto artesanal tejido a mano, con fibras y textura visibles. La pieza debe ser real y coherente con el trabajo que W’ke comparte.
- **Estilo:** fotografía editorial cálida, luz natural y fondo discreto. Evitar repetir exactamente la foto de producto de una artesanía o la foto del bloque “Manos que crean” en Nuestra historia.
- **Tamaño:** 1800 × 1200 px.
- **Relación:** 3:2 horizontal. El marco cambia según pantalla y conserva una altura mínima; mantener la trama o el canasto cerca del centro y con aire en los bordes.
- **Archivo integrado:** `assets/images/tienda-detalle-tejido.webp` (1800 × 1200, 3:2). La página usa una imagen propia para este bloque editorial.

## Secciones sin imágenes

- El encabezado del catálogo, los filtros, los controles de búsqueda y ordenamiento usan tipografía e iconos, sin fotografía.
- El estado vacío no usa imagen.
- La banda “Más que productos, una conexión con el territorio” está implementada en un componente reutilizable que no se monta en la página `/tienda` actual; por eso no se incluye como necesidad visual de esta ruta.

## Criterios generales

- Mantener fotografías auténticas de los productos publicados y evitar envases, etiquetas, plantas o piezas inventadas.
- No añadir logotipos, precios ni textos promocionales dentro de las imágenes; esos datos se muestran desde la ficha de Shopify y la interfaz.
- Exportar en WebP o JPG de buena calidad. Las imágenes de productos deben permanecer administradas en Shopify; el recurso editorial final puede guardarse en `public/images/` al integrarse.
