# Imágenes necesarias — Inicio (`/`)

Inventario visual de la portada para producir fotografías con IA y reemplazar recursos repetidos o provisionales. Cada sección comienza con el listado de archivos que hacen falta y luego incluye una ficha por imagen.

La portada tiene **9 apariciones de imagen en 3 secciones**, que idealmente deberían resolverse con **9 fotografías distintas**. Contacto y las cuatro tarjetas informativas de Territorio no llevan fotografía en el diseño actual.

## Producto destacado — hero

### Listado de imágenes

- `inicio-producto-riego.webp` — foto principal del producto Riego medicinal W’ke.

### Ficha de imagen: `inicio-producto-riego.webp`

- **Qué debe llevar:** frasco real de Riego medicinal W’ke junto a plantas del territorio. El frasco es el protagonista y su etiqueta real debe conservarse fielmente.
- **Estilo:** fotografía editorial de producto, luz natural y fondo cálido. Sin texto añadido, marcas nuevas ni etiquetas inventadas.
- **Tamaño:** 1600 × 1200 px.
- **Relación:** 4:3 horizontal. La página presenta la foto en 4:3 con un recorte decorativo en una esquina; dejar aire alrededor del producto.
- **Uso actual:** `assets/images/hero.webp` mide 1448 × 1086 (4:3) y permanece en el hero hasta contar con una foto final del producto. Ya no se reutiliza en el mosaico de Arte.

## Categorías de tienda

Tres fotos independientes, una por tarjeta.

### Listado de imágenes

- `inicio-categoria-artesanias.png` — tarjeta de Artesanías.
- `inicio-categoria-plantas.png` — tarjeta de Plantas aromáticas.
- `inicio-categoria-kenene.png` — tarjeta de Kénene en gotas.

### Ficha de imagen: `inicio-categoria-artesanias.webp`

- **Qué debe llevar:** pieza artesanal real —por ejemplo, canasto tejido— que muestre textura, fibras y trabajo manual.
- **Tamaño:** 1800 × 1200 px.
- **Relación:** 3:2 horizontal.
- **Composición:** sujeto reconocible, fondo natural y espacio alrededor. No incluir texto dentro de la imagen.

### Ficha de imagen: `inicio-categoria-plantas.webp`

- **Qué debe llevar:** planta aromática del territorio, con hojas y flor si aplica. Fotografía botánica natural.
- **Tamaño:** 1800 × 1200 px.
- **Relación:** 3:2 horizontal.
- **Composición:** sujeto reconocible, fondo natural y espacio alrededor. No incluir texto dentro de la imagen.

### Ficha de imagen: `inicio-categoria-kenene.webp`

- **Qué debe llevar:** frasco real de Kénene en gotas acompañado por semillas, frutos u hojas del territorio. Mantener forma y etiqueta auténticas.
- **Tamaño:** 1800 × 1200 px.
- **Relación:** 3:2 horizontal.
- **Composición:** sujeto reconocible, fondo natural y espacio alrededor. No incluir texto añadido ni inventar detalles del envase.

- **Archivos integrados:** `assets/images/inicio-categoria-artesanias.png`, `inicio-categoria-plantas.png` e `inicio-categoria-kenene.png` (1536 × 1024, 3:2). La página usa estas fotos directamente en sus tarjetas.

## Territorio y cultura

### Listado de imágenes

- `inicio-territorio.webp` — fotografía documental del territorio.

### Ficha de imagen: `inicio-territorio.webp`

- **Qué debe llevar:** vegetación viva y un detalle ambiental que ubique la escena en Putumayo.
- **Estilo y límites:** fotografía documental que transmita naturaleza y vida cotidiana. No mostrar productos ni escenificar ceremonias.
- **Tamaño:** 1800 × 1200 px.
- **Relación:** 3:2 horizontal. Mantener el sujeto cerca del centro y dejar contexto alrededor.
- **Archivo integrado:** `assets/images/inicio-territorio.webp` (1800 × 1200, 3:2). La página usa esta imagen propia para Territorio.

La imagen acompaña el texto y lleva el pie “Naturaleza y vida en el territorio”. Las cuatro tarjetas inferiores —Territorio vivo, Saberes ancestrales, Plantas del territorio y Ríos y vida— son módulos tipográficos con iconos y no requieren imágenes.

## Arte y creación

El mosaico presenta cuatro fotografías enlazadas a `/arte`. Son referencias visuales de W’ke, no obras atribuidas a Thomas Queta. Mientras no haya obras originales publicadas, no generar pinturas o piezas ficticias como si fueran suyas. Usar detalles de materiales, plantas y preparaciones reales.

### Listado de imágenes

- `inicio-arte-tejido.webp` — detalle de tejido artesanal.
- `inicio-arte-botanica.webp` — plantas del territorio.
- `inicio-arte-semillas.webp` — semillas, frutos u hojas.
- `inicio-arte-preparacion.webp` — detalle de preparación botánica W’ke.

Las celdas cambian de forma entre escritorio y móvil. Preparar originales **1800 × 1200 px, 3:2 horizontal**, con sujeto centrado y margen de seguridad; la última celda es muy panorámica y recorta más alto que ancho.

### Ficha de imagen: `inicio-arte-tejido.webp`

- **Qué debe llevar:** detalle cercano de fibras y tejido artesanal auténtico, con textura visible.
- **Tamaño / relación:** 1800 × 1200 px, 3:2 horizontal.

### Ficha de imagen: `inicio-arte-botanica.webp`

- **Qué debe llevar:** composición botánica de plantas del territorio, distinta de la foto de categoría.
- **Tamaño / relación:** 1800 × 1200 px, 3:2 horizontal.

### Ficha de imagen: `inicio-arte-semillas.webp`

- **Qué debe llevar:** semillas, frutos u hojas en una composición de naturaleza y materia; sin representar prácticas reservadas.
- **Tamaño / relación:** 1800 × 1200 px, 3:2 horizontal.

### Ficha de imagen: `inicio-arte-preparacion.webp`

- **Qué debe llevar:** detalle de preparación botánica W’ke con producto real y etiqueta fiel. No repetir la foto del hero ni inventar envases.
- **Tamaño / relación:** 1800 × 1200 px, 3:2 horizontal.
- **Uso actual:** el mosaico reutiliza las fotos de categorías de plantas, artesanías y Kénene, más la del producto destacado. Reemplazar esas cuatro apariciones por imágenes propias de Arte.

## Criterios generales

- Priorizar fotografías originales de productos, plantas, materiales y territorio, con luz natural y acabado editorial cálido.
- No incluir letras, logotipos, etiquetas inventadas, empaques ficticios ni elementos culturales sensibles. Para productos, usar como referencia el envase y la etiqueta reales.
- Exportar en WebP o JPG de buena calidad y guardar las imágenes finales en `public/images/` cuando se integren.
- Las capturas en `docs/references/` orientan la composición; no son recursos para publicar.

La página `/tienda`, las tarjetas de productos y las fichas de producto tendrán su propio archivo dentro de `docs/creacion-imagenes/`. Sus imágenes de catálogo deben venir de fotografías reales asociadas a los productos en Shopify.
