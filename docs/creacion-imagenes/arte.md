# Imágenes necesarias — Arte (`/arte`)

Inventario de la página de Arte. Cada sección comienza con el listado de archivos y continúa con una ficha por imagen. La página presenta referencias visuales y, cuando haya obras publicadas, imágenes de producto procedentes de Shopify.

## Hero — El arte de mirar

El hero usa dos fotos en columnas verticales. Las imágenes reaparecen actualmente en el explorador de referencias; para el resultado final se recomiendan fotos distintas en cada sección.

### Listado de imágenes

- `arte-hero-naturaleza.webp` — foto botánica vertical.
- `arte-hero-trama.webp` — detalle vertical de tejido artesanal.

### Ficha de imagen: `arte-hero-naturaleza.webp`

- **Qué debe llevar:** hojas y una flor del territorio, con luz natural y detalle visible en las formas y los colores.
- **Estilo:** fotografía botánica editorial. Debe sentirse como una referencia de observación, no como una obra atribuida a Thomas Queta.
- **Tamaño:** 1600 × 2000 px.
- **Relación:** 4:5 vertical. La interfaz la presenta a 4:5; mantener hojas y flor dentro de una zona segura central.
- **Archivo integrado:** `assets/images/arte-hero-naturaleza.webp` (1600 × 2000). Se usa en el hero de Arte.

### Ficha de imagen: `arte-hero-trama.webp`

- **Qué debe llevar:** acercamiento de una trama artesanal auténtica, con fibras y cruces visibles. Evitar mostrar una pieza ficticia como obra de la familia.
- **Estilo:** fotografía editorial cálida de textura, sin texto ni objetos añadidos.
- **Tamaño:** 1200 × 1600 px.
- **Relación:** 3:4 vertical. La interfaz la presenta a 3:4; conservar detalle en el centro y alrededor.
- **Archivo integrado:** `assets/images/arte-hero-trama.webp` (1200 × 1600). Se usa en el hero de Arte.

## Las obras — Galería de Shopify

### Listado de imágenes

- Una imagen principal real por cada obra publicada en la colección de Shopify `obras-thomas-queta` (o en la colección de arte que esté configurada).

### Ficha por obra publicada

- **Qué debe llevar:** fotografía o reproducción fiel de la obra original que Thomas Queta decida publicar. Mostrar la pieza completa y sus colores reales; no crear imágenes de obras con IA ni simular detalles que no existan.
- **Origen:** imagen destacada y galería asociadas al producto de la obra en Shopify. El nombre depende del título real de cada pieza; no se define un nombre genérico de archivo.
- **Tamaño recomendado:** 1600 × 2000 px o mayor, para conservar detalle al ampliar.
- **Relación:** preferiblemente 4:5 vertical, que coincide con las tarjetas. Si la obra tiene otra orientación, conservar su proporción original y componerla sobre fondo neutro; la tarjeta usa `object-contain`.
- **Estado actual:** cuando no hay obras publicadas, la página muestra un estado de preparación y no necesita una imagen ficticia.

## Referencias visuales — Elige una mirada

El explorador contiene tres estudios: Naturaleza, Trama y Línea. La imagen principal cambia entre 4:3 en móvil y 3:2 desde pantallas pequeñas; miniaturas y visor ampliado usan la misma fuente. Crear un archivo propio para cada estudio para no repetir los recursos del hero.

### Listado de imágenes

- `arte-mirada-naturaleza.webp` — referencia de colores y formas botánicas.
- `arte-mirada-trama.webp` — referencia de tejido y ritmo visual.
- `arte-mirada-linea.webp` — ilustración gráfica botánica azul.

### Ficha de imagen: `arte-mirada-naturaleza.webp`

- **Qué debe llevar:** varias hojas verdes y una flor roja iluminadas por el sol; enfocar formas, contraste y variación de verdes.
- **Estilo:** fotografía realista de referencia botánica, distinta de la imagen del hero.
- **Tamaño:** 1800 × 1200 px.
- **Relación:** 3:2 horizontal. La interfaz recorta a 4:3 en móvil y 3:2 en pantallas mayores; mantener el foco en la zona central.

### Ficha de imagen: `arte-mirada-trama.webp`

- **Qué debe llevar:** detalle de tejido artesanal con tramas naturales, rojas y negras; que se aprecie el ritmo y el cruce de fibras.
- **Estilo:** fotografía de referencia, sin atribuir la pieza a Thomas ni presentarla como obra en venta. Debe ser diferente de `arte-hero-trama.webp`.
- **Tamaño:** 1800 × 1200 px.
- **Relación:** 3:2 horizontal. Mantener la textura importante en el centro para los recortes adaptables.

### Ficha de imagen: `arte-mirada-linea.webp`

- **Qué debe llevar:** ilustración decorativa original de hojas, frutos y flores en azul sobre papel claro; líneas limpias y formas botánicas sencillas.
- **Estilo:** recurso gráfico de acompañamiento, no una obra atribuida al artista ni un símbolo cultural. Fondo claro para que funcione con el ajuste `contain`.
- **Tamaño:** 1800 × 1200 px.
- **Relación:** 3:2 horizontal. La interfaz conserva la ilustración completa con margen interior; también se usa como miniatura.
- **Archivo integrado:** `assets/images/arte-mirada-linea.webp` (1800 × 1200). Reemplaza el recurso decorativo vertical anterior.

## Criterios generales

- Las referencias del cuaderno ayudan a observar naturaleza, memoria, forma y textura; no deben presentarse como obras originales de Thomas Queta.
- Mantener una línea editorial cálida y natural, con fondos sobrios que no compitan con las obras.
- No incluir marcas de agua ni textos generados dentro de las fotografías. Para las obras, usar exclusivamente imágenes reales autorizadas y sus datos publicados en Shopify.
- Exportar en WebP o JPG de buena calidad y guardar recursos finales propios en `public/images/`; las imágenes de obras permanecen gestionadas en Shopify.
