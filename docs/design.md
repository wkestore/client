# Contrato de diseño W’ke

Esta guía registra las decisiones visuales acordadas para la tienda. Sirve para mantener una línea coherente mientras reemplazamos el diseño por partes. La referencia visual y el alcance que indique el usuario para cada tarea tienen prioridad sobre cualquier decisión tentativa de esta guía.

## Lenguaje visual

- **Carácter:** editorial, cálido, botánico y artesanal, con una voz visual conectada con el territorio. La página `/nuestra_historia` es la referencia principal para este lenguaje.
- **Paleta:** marfil cálido (`#FAF8F4`) como fondo base; azul tinta (`#102B50`) para encabezados y texto de mayor jerarquía; azul pizarra (`#466581`, `#52789E`) para texto secundario, pies y detalles; coral oscuro (`#D92F36`) para líneas, llamadas y acciones. Usar variaciones cálidas y suaves (`#F1EDE4`, `#EDE8DD`) para distinguir secciones sin crear bloques de alto contraste. Evitar el blanco frío y grandes superficies azul oscuro como tratamiento por defecto.
- **Jerarquía tipográfica:** combinar títulos serif grandes, de ritmo editorial, con rótulos sans pequeños en mayúsculas y espaciado amplio. Usar sans legible en párrafos, navegación y controles. Reservar la cursiva serif para subtítulos o detalles breves. La serif actual es genérica del sistema; queda pendiente elegir una tipografía de marca si se proporciona.
- **Composición:** dar aire generoso entre secciones y alrededor del contenido. Alternar composiciones abiertas —texto junto a fotografía, introducciones de dos columnas y bloques editoriales— con módulos compactos. Limitar el ancho de lectura de los párrafos, mientras las bandas y fotografías pueden usar más ancho. Mantener una alineación clara, sin forzar simetría en cada sección.
- **Módulos y tarjetas:** tomar como pauta los pilares de “Nuestras raíces están vivas”: módulos abiertos en columnas, separados por líneas finas, con icono o número discreto, título serif y descripción breve. Evitar que cada contenido se convierta en una tarjeta con fondo, sombra o borde cerrado. Una imagen, un tono cálido alterno o una línea pueden dar estructura cuando haga falta.
- **Detalles:** usar reglas finas, pies de foto breves, rótulos editoriales y acentos coral puntuales para ordenar la lectura. Los botones pueden tener relleno coral oscuro y texto claro cuando sean la acción principal; los enlaces secundarios pueden usar subrayado o una línea inferior.
- **Iconografía:** Lucide React para iconos de interfaz e ilustraciones pequeñas. Usar trazos finos y azul pizarra; no competir con títulos o fotografías.
- **Fotografía:** priorizar fotos originales de productos, plantas, materiales y territorio. Las capturas de referencia sirven para orientar la composición, no como imágenes que se publican en la tienda.

### Navegación rápida dentro de una página

En páginas largas con secciones claramente diferenciadas, se puede usar una navegación local de anclas como la de `/arte`: una barra discreta bajo el navbar global, nombres breves para las secciones, indicador activo y una línea fina de progreso. El acceso “Volver arriba” completa el recorrido. Debe seguir la paleta, la tipografía y los bordes del sitio; se incorpora solo cuando ayude a orientarse y no como requisito para todas las páginas. En móvil, mantener los destinos visibles y fáciles de tocar.

### Patrón editorial para nuevas secciones

Usar `/nuestra_historia` como guía de tono visual, no como plantilla que se copia sección por sección. Conservar la personalidad y la función de cada página, aplicando una jerarquía tipográfica serif/sans, la paleta cálida, el espacio generoso y los módulos abiertos descritos arriba. Elegir en cada sección la composición que mejor explique su contenido; no es necesario repetir el hero, las columnas ni las imágenes de esta página. Las decisiones de comportamiento, contenido de Shopify y navegación se mantienen salvo que el alcance de la tarea indique lo contrario.

### Escala tipográfica de la portada `/`

La portada usa roles compartidos para reducir variaciones entre secciones. Las clases están definidas con prefijo `home-` en `app/globals.css`.

- **Título principal:** serif azul tinta, de `2.8rem` a `5.5rem`, interlineado compacto. Se reserva para el título del hero.
- **Título de sección:** serif azul tinta, de `2.4rem` a `4.5rem`, con el mismo interlineado compacto. Se usa en Territorio, Arte y Contacto.
- **Título de módulo:** serif de `1.5rem` (24 px), hasta `1.75rem` (28 px) en tarjetas y módulos. El encabezado del formulario usa `1.5rem` hasta `1.875rem` (30 px).
- **Título de dato:** serif de `1.125rem` (18 px) para nombres como Correo, Ubicación y WhatsApp.
- **Subtítulo editorial:** serif cursiva, fluida de `1.45rem` a `2rem`; es un acento reservado para el hero.
- **Párrafo:** sans de 14 px en móvil y 16 px desde pantallas medianas, con interlineado amplio de 28/32 px.
- **Rótulo de sección:** sans semibold, mayúsculas, 10 px en móvil y 12 px en pantallas medianas, tracking de `0.18em`.
- **Pie de foto y microtexto editorial:** sans de 10 px, tracking de `0.12em`. Los valores del hero también usan 10 px para mantener una lectura cómoda.
- **Etiqueta de formulario:** sans semibold de 10 px, mayúsculas y tracking de `0.12em`.
- **Acciones:** sans semibold de 12 px, mayúsculas y tracking de `0.08em`.
- **Enlaces del footer:** sans de 14 px en todos los tamaños de pantalla.

La cursiva se conserva en el subtítulo del hero y en números decorativos; no crea una escala adicional de títulos.

## Referencias guardadas

Las capturas siguientes están en `client/docs/references/`. Se usan para comparar composición, color y jerarquía; no deben ponerse como fondos o imágenes de producto.

| Archivo                                                                         | Uso                                                                                                                     |
| ------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| [`navbar-desktop.png`](./references/navbar-desktop.png)                         | Referencia del navbar de escritorio: enlaces, logo centrado, búsqueda, cuenta y carrito.                                |
| [`home-hero-intro.png`](./references/home-hero-intro.png)                       | Recorte del bloque “Nuestros productos”, implementado primero en la portada.                                            |
| [`featured-product-card.png`](./references/featured-product-card.png)           | Referencia visual de la tarjeta de producto destacado.                                                                  |
| [`home-hero-featured-product.png`](./references/home-hero-featured-product.png) | Composición del hero con el texto a la izquierda y el producto destacado a la derecha.                                  |
| [`category-cards.png`](./references/category-cards.png)                         | Diseño de referencia para las tarjetas de Artesanías, Plantas aromáticas y Kénene en gotas.                             |
| [`home-full-design.png`](./references/home-full-design.png)                     | Vista general de la portada planeada: hero con producto destacado, tarjetas de categorías y botón para ver el catálogo. |

## Imágenes de contenido que faltan

`docs/references/` debe guardar diseños, capturas y ejemplos visuales. Para que las imágenes aparezcan en la tienda, guardar los archivos originales aparte, dentro de `client/public/images/` (crear la carpeta cuando se añadan):

- Foto limpia del producto destacado “Riego medicinal W’ke”; la foto contextual actual está en `client/assets/images/hero.webp` y se usa en el hero.

No recortar estos elementos de `home-full-design.png`: la captura está aplanada y tiene texto, producto y fondo mezclados. Si todavía no tenemos fotos originales, dejar los espacios preparados o usar un tratamiento visual temporal; no inventar etiquetas ni detalles del producto.

## Decisiones implementadas

### Navbar

- Franja marfil de ancho completo sin línea inferior.
- En escritorio: navegación a la izquierda, logo centrado y acciones de buscar, cuenta y carrito a la derecha.
- En móvil, el acceso a Mi cuenta permanece visible como icono junto a búsqueda y carrito, y lleva a `/cuenta`.
- La búsqueda compacta se expande al activarse con un campo subrayado; sus sugerencias usan fondo marfil, reglas finas y acento coral, sin cápsulas ni sombras. En el menú móvil, el campo ocupa todo el ancho y queda visible desde que se abre el menú.
- Mostrar siempre las opciones **Inicio, Tienda, Nuestra historia, Arte y Contacto**.
- El logo actual es `client/public/logo.png` y se presenta a 52 × 52 px.
- El icono hamburguesa está oculto por ahora; se retomará al trabajar las vistas responsivas.
- Conservar las integraciones existentes con los menús de Shopify y el modal del carrito.

### Portada `/` — hero del producto

- `app/page.tsx` muestra el producto principal “Riego medicinal W’ke” con título `h1`, descripción, presentaciones y acceso a su ficha. Busca el producto en `hidden-homepage-featured-items`; si no lo encuentra, enlaza a la búsqueda de respaldo.
- `components/product/home-featured-hero.tsx` conecta las variantes y precios publicados en Shopify, y mantiene valores de referencia si no hay datos disponibles. La fotografía `assets/images/hero.webp` ocupa el lado derecho en escritorio y aparece primero en móvil.
- El hero usa la escala tipográfica de portada, subtítulo serif cursivo, recorte orgánico en una esquina, pie de foto y opciones abiertas con reglas finas. Los tres valores de marca cierran el bloque con iconos y líneas superiores. La acción principal es coral oscuro `#D92F36`.
- La acción principal del hero añade la presentación seleccionada al carrito: usa la variante disponible de Shopify cuando existe y el carrito local de muestra sin Shopify. “Ver producto” permanece como enlace secundario y conserva la presentación elegida al abrir la ficha.

### Categorías — portada `/`

- La grilla usa `components/grid/category-cards.tsx` y `components/grid/category-card.tsx`, y sigue inmediatamente al hero.
- Cada módulo conserva imagen, texto, icono y destino de colección de Shopify. Las fotos son rectangulares en proporción 3:2 y con esquinas rectas; debajo, una regla fina, icono pizarra, título serif en caja mixta, descripción sans y flecha coral forman un módulo abierto.
- La grilla tiene espacio amplio entre columnas, se apila en pantallas pequeñas e incluye el enlace editorial “Ver todos los productos”. La captura `category-cards.png` guía contenido y proporción, no bordes ni tipografía.
- Se usan `assets/images/car_hero_2.png` para Artesanías, `car_hero_1.png` para Plantas aromáticas y `car_hero_3.png` para Kénene en gotas.

### Territorio y cultura — portada `/`

- La sección combina una fotografía real de plantas con texto editorial en dos columnas sobre fondo cálido suave. La foto es horizontal, rectangular, sin esquinas redondeadas y con pie descriptivo.
- Rótulo sans con línea coral, titular serif, párrafo contenido y enlace subrayado retoman la jerarquía de `/nuestra_historia`.
- Debajo, cuatro enlaces abiertos usan regla superior, icono y número discretos, título serif, descripción sans y flecha coral. “Ríos y vida” queda como módulo tipográfico, sin presentar la foto de un producto como paisaje.

### Trabajo artístico de Thomas Queta — portada `/`

- Presentación editorial abierta sobre marfil: rótulo sans, titular serif, párrafo contenido y enlace subrayado a `/arte`. La introducción se compone en dos columnas antes de la cuadrícula.
- Un mosaico de cuatro fotografías de plantas, tejido artesanal y preparaciones W’ke forma el gancho visual. Las celdas tienen tamaños variados, bordes rectos y un indicador de enlace a `/arte`.
- Las fotos se identifican como referencias visuales de W’ke, no como obras atribuidas a Thomas. `/arte` conserva la selección de obras y el estado “Próximamente” mientras no haya obras originales publicadas.

### Contacto — portada `/`

- Sección final en fondo cálido suave, con título serif, texto editorial y formulario en dos columnas. La variante actual se presenta sin imagen.
- Correo, ubicación y disponibilidad de WhatsApp aparecen al final en una fila de tres módulos abiertos, separados por líneas finas; en móvil se apilan. Conservan iconos lineales azules, títulos serif y texto sans. El formulario usa etiquetas visibles, campos subrayados y una acción coral.
- Los controles reutilizables del formulario viven en `components/forms/form-fields.tsx`: `TextField`, `MessageField` y `SelectField`. Mantienen etiquetas visibles, tipografía sans y subrayado fino; pueden usarse en formularios de otras secciones conservando sus etiquetas y textos accesibles.
- Se conserva `mailto:contacto@wke.com`: prepara el mensaje en la aplicación de correo y no afirma que ya fue enviado. WhatsApp se identifica como canal aún no disponible.

### Footer

- Mantener su estructura sencilla y el menú de enlaces que llega de Shopify.
- El pie muestra el año actual, “W’ke. Todos los derechos reservados.” y “Hecho con cuidado en Colombia.”
- Se quitaron los créditos y el botón de Vercel.
- En la portada `/`, usar la variante editorial en marfil, azul pizarra y líneas finas para cerrar el recorrido. Las demás rutas conservan la presentación compartida actual.

### Tienda — catálogo `/tienda`

- La entrada de la tienda presenta un hero editorial en la paleta cálida, con titular y un producto real en primer plano. Se prioriza un riego medicinal cuando existe; en su ausencia se usa el primer producto del catálogo. La acción lleva al producto de Shopify o abre la ficha de muestra según el caso. Con catálogo vacío aparece una gráfica botánica simple.
- Una franja breve de valores separa el hero del catálogo. El botón principal lleva a la sección `#catalogo`, seguida por categorías, búsqueda, filtros y tarjetas. Las tarjetas dan más espacio a la fotografía y mantienen las acciones y estados comerciales existentes.
- Al final del catálogo, una fotografía de tejido y un enlace a `/nuestra_historia` conectan los productos con su contexto familiar.
- Debajo del hero, fondo marfil y títulos serif azul tinta acompañan módulos de producto con fotografía, categoría, descripción y precio. La cuadrícula usa una columna en móvil, dos desde 640 px y cuatro desde 1280 px; se puede cambiar a lista. Aplicar líneas sutiles y espacio para separar productos, evitando sombras o superficies blancas frías como estilo dominante.
- Categorías en botones horizontales con conteos, búsqueda por nombre o descripción que ignora tildes, orden y limpieza de filtros. Con productos reales hay filtros por disponibilidad y precio; el filtro y orden de precio se ofrecen cuando los importes comparten moneda.
- Los productos reales se obtienen de Shopify y de sus colecciones, deduplicados por identificador. Se preservan los enlaces `/product/<handle>`. Las categorías se reconocen por colección y por el título o las etiquetas del producto; “Arte” no debe coincidir con “Artesanías”. Solo se muestran categorías con productos.
- Cada tarjeta muestra “Añadir al carrito”: los productos de Shopify con una sola variante disponible se agregan desde el catálogo; los que tienen varias variantes llevan a su ficha para elegir una opción. En productos de muestra y agotados, la acción de compra queda desactivada.
- Sin configuración de Shopify se usa `lib/storefront/preview-products.ts` para mostrar productos de muestra. Sus precios en COP son ilustrativos y no representan precios publicados; la disponibilidad permanece sin confirmar. Se pueden agregar a un carrito local de muestra para probar cantidades y eliminación, sin crear productos ni pedidos en Shopify.
- Con Shopify configurado y sin productos publicados se muestra un estado vacío; no se mezclan productos de muestra con el catálogo real.
- El catálogo ocupa el centro de la página. Se retiraron de esta ruta el carrusel duplicado de recomendaciones y el banner que mostraba un frasco con una descripción de paisaje.

### Carrito — panel lateral

- Panel lateral marfil de ancho cómodo, con encabezado editorial, acento coral y cierre visible. En móvil ocupa todo el ancho; la lista de productos se desplaza y el resumen permanece accesible al pie.
- El estado vacío usa un mensaje claro y un acceso a `/tienda`. Con productos, cada fila muestra imagen, nombre, variante, precio de línea, controles de cantidad y acción para quitar. La imagen y el nombre llevan a la ficha del producto correspondiente.
- El resumen usa un fondo cálido suave y presenta subtotal, envío pendiente de calcular y total estimado. La acción coral lleva al checkout de Shopify; un enlace secundario cierra el panel para seguir explorando.
- Se conservan las acciones de Shopify para crear carrito, añadir, actualizar, quitar y pagar. Sin Shopify, el carrito de muestra se guarda localmente en el navegador y permite añadir, actualizar y quitar productos; el pago queda desactivado y se identifica como vista de muestra.
- La ficha de muestra de Riego medicinal W’ke añade la presentación elegida (60 ml o 120 ml) al carrito local con su precio ilustrativo correspondiente.

### Ficha de producto — `/product/[handle]`

- La ficha usa una composición editorial abierta de dos columnas: galería amplia sobre tono cálido y detalles del producto en una columna legible, con resumen de compra visible al desplazarse en escritorio. En móvil la galería aparece antes de la información.
- El resumen de producto mantiene una separación superior suficiente para quedar libre del navbar al desplazarse. La ficha de respaldo evita repetir la descripción debajo del bloque de compra y mantiene una presentación visual limpia.
- Título serif azul tinta, precio de Shopify, descripción publicada, variantes, disponibilidad y acción coral conservan el orden y la jerarquía necesarios para decidir y comprar. Las selecciones de variante, la galería y el carrito conservan sus integraciones actuales.
- La galería usa un marco cuadrado (1:1) sobre tono cálido. Muestra miniaturas en una columna a la izquierda en escritorio y en una tira horizontal en móvil; la activa lleva indicador coral. La tira también permanece visible con una sola foto; las flechas se habilitan al haber varias. No se recortan fotografías originales para llenar espacios.
- Durante esta etapa de diseño, las tarjetas y enlaces de producto conducen a una ficha única de Riego medicinal W’ke (`/product/preview-riego`). Si está publicado, la ficha carga su contenido y compra desde Shopify; si no, muestra presentaciones y precios de referencia y mantiene desactivada la acción de compra. Los avisos de diseño y confirmación no aparecen en la ficha. Se omiten recomendaciones de otros productos para evitar enlaces que vuelvan a esta misma ficha.

### Nuestra historia — `/nuestra_historia`

- Página de referencia del patrón editorial: vista de ancho amplio y con buen espacio entre bloques; fondo marfil, texto azul pizarra, títulos serif de escala marcada, rótulos sans pequeños en mayúsculas y acentos coral puntuales. El encabezado equilibra el texto y una fotografía de hojas y flor en dos columnas, con un recorte orgánico; siguen el relato, una sección visual sobre el vínculo con el territorio, un recorrido abierto con enlaces a plantas, artesanías y arte, los vínculos con los saberes y la familia, una sección sobre el trabajo artesanal, una reflexión familiar y un acceso a `/tienda`.
- En “Nuestras raíces están vivas”, las tres piezas funcionan como módulos abiertos en columnas: una línea superior, icono y número discretos, título serif y descripción sans. No tienen fondo individual ni sombra. Este tratamiento de “tarjetitas” —separación, ritmo y jerarquía sin encerrar cada pieza— es una referencia para módulos de otras páginas, sin replicar necesariamente su contenido o distribución.
- Las secciones alternan marfil con tonos cálidos suaves para organizar el recorrido. La imagen y los bloques de texto pueden extenderse a lo ancho cuando la composición lo pide; los párrafos conservan un ancho cómodo de lectura. En móvil el contenido se apila manteniendo el aire y la jerarquía.
- Usa las imágenes existentes `assets/images/car_hero_1.png` y `assets/images/car_hero_2.png`, descritas como plantas y detalle de un canasto. No presenta fotografías de productos como paisajes ni crea retratos o biografías de la familia.
- La sección del territorio usa `assets/images/hero-territory-v2.png`, una escena botánica generada, no una fotografía de un lugar real específico. El texto se mantiene general, sin atribuir prácticas o datos geográficos concretos.
- El recorrido “De la naturaleza a nuestras creaciones” conecta plantas y preparaciones y artesanías con sus búsquedas de tienda, y el arte con `/arte`. Sus tres módulos abiertos usan iconos, numeración discreta, descripción breve y enlace subrayado, sin fondos de tarjeta.
- “Voces de la familia” presenta una reflexión colectiva en primera persona plural, sin atribuirla a un integrante específico. Se distingue con fondo cálido suave y tipografía serif, conservando el tono editorial de la página.
- Se conserva el contenido de Shopify: busca la página `nuestra_historia` y, si no existe, `nuestra-historia`. El título, el cuerpo y los metadatos publicados tienen prioridad. Sin configuración o sin página, usa un texto general basado en la presentación familiar y cultural que ya existe en la portada; quedan pendientes el relato biográfico definitivo y fotos familiares si se proporcionan.
- `/nuestra-historia` redirige permanentemente a `/nuestra_historia`, que es la dirección usada en el navbar. Así funcionan también los enlaces de la portada.
- La ruta tiene su propio footer y no utiliza el contenedor estrecho de las páginas genéricas de Shopify. Las demás páginas informativas mantienen su integración actual.

### Arte y creación — `/arte`

- Encabezado y hero: migas de pan sobre marfil y composición editorial de dos columnas. El texto usa un título serif de escala contenida, una breve introducción y una acción principal coral; el enlace secundario permanece abierto y subrayado. A la derecha, fotografías rectangulares de plantas y tejido se ordenan sin marcos ni inclinaciones, con un pie discreto que las identifica como referencias visuales de W’ke, no obras atribuidas a Thomas Queta. El título publicado de Shopify tiene prioridad sobre el titular de diseño.
- Navegación local: barra marfil inmediatamente después del hero, con destinos La mirada / Obras / Cuaderno, indicador activo coral, progreso fino y acceso para volver arriba. Se mantiene sticky dentro de `/arte` y ajusta su posición para seguir la aparición y ocultamiento del navbar global; deja de acompañar al llegar al final de su contenedor. Las anclas dejan espacio para ambas barras y en móvil los destinos se mantienen visibles y con área táctil suficiente.
- Obras: aparecen después del hero como primer destino de compra. El hero prioriza “Ver obras disponibles” cuando hay obras disponibles; si hay productos pero ninguno disponible, ofrece “Ver obras”; con la colección vacía indica “Ver próximas obras”. El cuaderno es un enlace secundario. Las tarjetas muestran precio, disponibilidad y descripción publicada en Shopify, y llevan a la ficha correspondiente conservando el origen `/arte`. La sección usa fondo cálido suave (`#F1EDE4`), títulos azul tinta y texto azul pizarra. Las piezas se presentan en una cuadrícula alineada, con imágenes completas sobre tono cálido, módulos abiertos y reglas finas. Si aún no hay obras publicadas, el encabezado presenta la selección en preparación y la sección muestra tres ejes editoriales: Naturaleza, Memoria y Expresión, sin mostrar productos ficticios.
- Cuaderno de miradas: sigue a las obras en una banda cálida y se presenta como una experiencia editorial. El texto declara que las imágenes de plantas, tejido y gráfica botánica son referencias de W’ke, no obras de Thomas ni productos a la venta. Naturaleza, Trama y Línea se eligen con botones táctiles en móvil y filas con miniaturas en escritorio; la opción activa usa tono cálido y acento coral. El visor ampliado conserva su fondo oscuro para centrar la atención en la referencia; mantiene navegación, zoom y controles actuales.
- La mirada de Thomas: composición editorial de dos columnas sobre marfil, con nombre serif, descriptor breve y acento coral. El cuerpo de Shopify conserva prioridad; si no está disponible, se muestra una presentación de extensión media sobre la relación de Thomas con W’ke, su enfoque artístico y el contexto de las obras, seguida del enlace a `/nuestra_historia`.
- Las fichas abiertas desde `/arte` usan un rótulo de obra, link de regreso a la galería y campos opcionales de metafields Shopify (`wke.medium`, `wke.dimensions`, `wke.year`, `wke.work_type`, `wke.edition`, `wke.framing`). Conservan variantes, precio y carrito de Shopify; la ficha oculta los datos que no estén cargados y no muestra los módulos genéricos de venta de otros productos.
- Cierre y footer: el cierre conserva el fondo cálido suave y la llamada coral a `/tienda`. `/arte` usa la variante editorial del footer común, con paleta marfil, azul pizarra y líneas finas; conserva su menú de Shopify, el año actual y los textos de marca.
- La navegación “La mirada / Obras / Cuaderno” es un acceso rápido entre secciones: aparece después del hero, marca la sección activa, incluye el progreso de lectura y permite volver arriba. Es una solución opcional para páginas largas; reutilizar la idea de orientación, no necesariamente estos rótulos o esta barra en todas las rutas.
- Las fotografías del collage y la gráfica se identifican como referencias de W’ke. No se presentan como obras de Thomas Queta ni se inventan biografías, títulos de obras, técnicas, fechas o precios.
- El “Cuaderno de miradas” permite elegir Naturaleza, Trama o Línea. Cambian la imagen, el texto y la paleta cromática. Las referencias son las fotos existentes de plantas y tejido y la decoración `background_4.webp`; las paletas describen los colores de estas referencias, no técnicas del artista. El estado seleccionado usa un fondo cálido suave y un acento coral, manteniendo los módulos abiertos. El cuaderno ocupa un lugar editorial secundario a las obras vendibles.
- Visor ampliado con navegación circular anterior/siguiente, flechas de teclado, cierre con Escape y botón, y manejo del foco mediante Headless UI. Las imágenes ampliadas se muestran completas.
- El visor incluye miniaturas para elegir una referencia y zoom de detalle al 200%, con desplazamiento dentro de la imagen. Al cambiar de referencia o cerrar, el zoom se restablece. En detalle, las flechas permiten recorrer la imagen; en tamaño completo cambian de referencia. Se muestran instrucciones de teclado junto a los controles.
- En móvil los tres selectores aparecen antes de la imagen, para cambiar de mirada sin bajar hasta el texto. En escritorio se conserva el selector vertical.
- Las anclas de las secciones dejan espacio para el navbar global y la navegación local.
- El recorrido visual de `/arte` queda documentado de principio a fin: hero, navegación local, presentación de Thomas, obras, cuaderno de miradas, cierre y footer editorial.
- Banda tipográfica animada con control de pausa. Las animaciones y transiciones de entrada se desactivan con `prefers-reduced-motion`.
- La galería prioriza la colección dedicada de Shopify `obras-thomas-queta`. Mientras no exista, conserva la búsqueda de respaldo por términos completos como “arte”, “obras”, “pintura”, “escultura” o “ilustración”; no confunde “Arte” con “Artesanías”. Deduplica las piezas por identificador, conserva sus enlaces `/product/<handle>` y muestra las imágenes completas con `object-contain`. La colección debe crearse en Shopify Admin; el storefront no tiene acceso de administración.
- Sin obras publicadas, la sección presenta el estado editorial “Selección en preparación” y tres ejes de lectura, separado de las referencias visuales del cuaderno. Faltan los archivos y la información de las obras originales para llenar la galería.
- Se conserva la página de contenido `arte` de Shopify: su título, cuerpo y metadatos tienen prioridad. La presentación de Thomas y los enlaces a `/nuestra_historia` y `/tienda` completan la vista. El footer y las integraciones de Shopify se conservan.

### Dashboard de cuenta — `/cuenta`

- Encabezado editorial abierto sobre marfil con saludo, explicación breve y ruta de regreso a `/tienda`.
- Menú lateral interactivo para Mis compras, Mi cuenta, Direcciones y Ayuda; al seleccionar una opción cambia el panel principal. Ayuda presenta historial de conversaciones, un chat de demostración con envío local de mensajes y control para adjuntar pedidos de ejemplo. No envía mensajes ni los guarda fuera de la sesión.
- Un bloque de soporte enlaza a `/contacto`. No incorpora formularios de ingreso ni registro en esta etapa.

### Contacto — `/contacto`

- Página propia de ancho completo; reemplaza el formato genérico estrecho de la página dinámica solo para esta ruta. Hero editorial abierto en dos columnas sobre tono cálido suave: texto serif/sans, llamada a la acción y fotografía de plantas con pie breve y marco lineal coral. Continúa con una sección cálida de contacto y formulario.
- El formulario y los datos de contacto se presentan como módulos abiertos, con reglas finas, etiquetas visibles, campos subrayados y acción coral; no usan tarjetas cerradas ni sombras. El contenido conserva un ancho de lectura cómodo y se apila en móvil.
- Usa la foto existente de plantas, con un texto alternativo que describe su contenido.
- El título y resumen de la página publicada `contacto` en Shopify se conservan cuando existen; los metadatos SEO publicados tienen prioridad. Sin Shopify, se muestra contenido editorial de respaldo.
- El formulario mantiene la integración actual `mailto:contacto@wke.com`: prepara asunto y cuerpo, pero la persona debe confirmar el envío desde su aplicación de correo. No afirma que el mensaje se haya enviado ni incorpora un servicio nuevo.
- El footer del sitio se conserva. Falta confirmar el correo oficial de contacto si `contacto@wke.com` no es la dirección vigente.

## Forma de trabajo

- Avanzar una pieza de la tienda a la vez y confirmar la sección objetivo antes de ampliarla.
- Consultar las referencias guardadas y respetar el alcance de la petición actual.
- Preservar el comportamiento e integraciones de Shopify salvo que se pida cambiarlos.
- Registrar aquí las decisiones visuales nuevas cuando se acuerden; marcar como provisional cualquier aproximación que dependa de imágenes o fuentes pendientes.
