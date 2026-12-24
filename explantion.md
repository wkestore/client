# Mapa del proyecto

## ¿Qué es este proyecto?

`client/` contiene una tienda en línea construida con **Next.js App Router**, **React** y **TypeScript**. La interfaz se sirve desde Next.js y obtiene productos, colecciones, páginas, menús y datos del carrito desde **Shopify Storefront API**, usando consultas y mutaciones GraphQL.

En términos simples, las páginas de `app/` coordinan la experiencia; los componentes de `components/` dibujan partes reutilizables; y `lib/shopify/` concentra la comunicación con Shopify y adapta sus respuestas al formato que consume la interfaz.

## Estructura principal

```text
client/
├── app/                         # Rutas, layouts y endpoints de Next.js
│   ├── layout.tsx               # Layout global, navegación y proveedor del carrito
│   ├── page.tsx                 # Inicio
│   ├── product/[handle]/        # Detalle de producto
│   ├── search/                  # Búsqueda y colecciones
│   ├── [page]/                  # Páginas de contenido de Shopify
│   ├── api/revalidate/          # Endpoint para invalidar caché desde Shopify
│   ├── globals.css              # Estilos globales
│   ├── error.tsx                # Interfaz de error de la aplicación
│   ├── robots.ts                # Reglas para buscadores
│   ├── sitemap.ts               # Sitemap dinámico
│   └── opengraph-image.tsx      # Imagen Open Graph general
├── components/                  # UI reutilizable por rutas
│   ├── cart/                    # Carrito, contexto, acciones y controles
│   ├── layout/                  # Navbar, footer, búsqueda y grillas de catálogo
│   ├── product/                 # Galería, descripción y selector de variantes
│   ├── grid/                    # Grillas y tarjetas de productos
│   └── ...                      # Precio, logo, estados de carga, etc.
├── lib/
│   ├── shopify/                 # Cliente Shopify, GraphQL, tipos y adaptadores
│   │   ├── queries/             # Consultas GraphQL de lectura
│   │   ├── mutations/           # Mutaciones GraphQL (carrito)
│   │   ├── fragments/           # Fragmentos GraphQL compartidos
│   │   ├── index.ts             # Transporte y funciones de acceso a Shopify
│   │   └── types.ts             # Tipos de operaciones y modelos Shopify
│   ├── constants.ts             # Ordenamientos, tags y constantes Shopify
│   ├── type-guards.ts           # Validación de errores de Shopify
│   └── utils.ts                 # URL, variables de entorno y utilidades
├── fonts/                       # Fuente local
├── .env.example                 # Variables de entorno de referencia
├── package.json                 # Dependencias y comandos
├── next.config.ts               # Configuración de Next.js
├── tsconfig.json                # Configuración TypeScript
└── postcss.config.mjs           # Configuración PostCSS/Tailwind
```

## Rutas y páginas

Las carpetas dentro de `app/` definen las URLs de Next.js. Los segmentos entre corchetes son dinámicos y reciben valores de la URL.

| Archivo | URL aproximada | Función |
| --- | --- | --- |
| `app/page.tsx` | `/` | Portada con productos destacados, carrusel y pie de página. |
| `app/product/[handle]/page.tsx` | `/product/<handle>` | Busca el producto por handle y muestra imágenes, descripción, variantes y recomendaciones. |
| `app/search/page.tsx` | `/search?q=...` | Busca productos y permite ordenar resultados con parámetros de URL. |
| `app/search/[collection]/page.tsx` | `/search/<colección>` | Carga una colección y presenta sus productos ordenados. |
| `app/[page]/page.tsx` | `/<página>` | Renderiza páginas de contenido de Shopify (por ejemplo, páginas informativas). |
| `app/api/revalidate/route.ts` | `/api/revalidate` | Recibe solicitudes `POST` y delega la revalidación de caché. |

`app/layout.tsx` envuelve todas las páginas: configura metadatos y estilos, obtiene el carrito y comparte ese estado con el resto de la interfaz mediante `CartProvider`. También incluye la barra de navegación, notificaciones y contenido de cada ruta.

## Cómo se conecta la interfaz con Shopify

El recorrido habitual de los datos es:

```text
Ruta o componente
    ↓ llama una función de lib/shopify
lib/shopify/index.ts
    ↓ envía query/mutation con shopifyFetch
Shopify Storefront GraphQL API
    ↓ devuelve datos
adaptadores y tipos de lib/shopify
    ↓ entregan modelos a
componentes React
```

- `lib/shopify/index.ts` construye el endpoint de Shopify con `SHOPIFY_STORE_DOMAIN` y envía las solicitudes con `SHOPIFY_STOREFRONT_ACCESS_TOKEN`.
- `lib/shopify/queries/` reúne las operaciones de lectura de productos, colecciones, páginas, menús y carrito.
- `lib/shopify/mutations/cart.ts` contiene las operaciones para crear y modificar el carrito.
- `lib/shopify/fragments/` define campos reutilizados en varias consultas, como imágenes, SEO, productos y carrito.
- `lib/shopify/types.ts` tipa las respuestas y los modelos que usan los componentes.
- `lib/shopify/index.ts` también transforma conexiones GraphQL (edges/nodes) y prepara los datos para las páginas.

Por ejemplo, la página de producto recibe el `handle` de la URL, llama a `getProduct(handle)` y pasa el producto resultante a `Gallery` y `ProductDescription`. La búsqueda llama a `getProducts(...)` y pasa la lista a `ProductGridItems`.

## Cómo funciona el carrito

El estado visual y las operaciones del carrito se reparten entre varios archivos:

1. `app/layout.tsx` inicia la carga del carrito con `getCart()` y pasa la promesa a `CartProvider`.
2. `components/cart/cart-context.tsx` mantiene el estado compartido en el cliente y calcula actualizaciones optimistas para que la interfaz responda sin esperar la red.
3. Los componentes de `components/cart/` muestran el modal, agregan productos o ajustan y eliminan unidades.
4. `components/cart/actions.ts` contiene **Server Actions** (`"use server"`) que leen o modifican el carrito en Shopify y actualizan su caché.
5. Shopify identifica el carrito mediante la cookie `cartId`; `createCartAndSetCookie()` crea uno y guarda su ID. El checkout redirige a la URL que devuelve Shopify.

## Navegación y componentes compartidos

- `components/layout/navbar/index.tsx` consulta el menú de cabecera en Shopify y reúne enlaces, menú móvil, búsqueda y carrito.
- `components/layout/footer.tsx` carga el menú de pie desde Shopify.
- `components/grid/` contiene la presentación general del catálogo y las tarjetas de producto.
- `components/product/` concentra las piezas propias de la página de producto.
- `components/layout/search/` contiene controles y filtros relacionados con navegación y búsqueda.
- `components/welcome-toast.tsx`, `components/price.tsx`, `components/prose.tsx` y `components/icons/` ofrecen piezas auxiliares compartidas.

## Caché y revalidación

`lib/constants.ts` define los tags de caché `products`, `collections` y `cart`. Las funciones de Shopify etiquetan o invalidan los datos según el tipo de operación. El endpoint `app/api/revalidate/route.ts` delega en `revalidate()` de `lib/shopify/index.ts`, donde se comprueba el secreto de revalidación y se invalidan los tags correspondientes cuando llega una notificación de Shopify.

## Configuración local

Las variables de referencia están en `.env.example`:

- `SHOPIFY_STORE_DOMAIN`: dominio de la tienda Shopify.
- `SHOPIFY_STOREFRONT_ACCESS_TOKEN`: token para Storefront API.
- `SHOPIFY_REVALIDATION_SECRET`: secreto usado para validar solicitudes de revalidación.
- `SITE_NAME` y `COMPANY_NAME`: nombres usados en metadatos y pie de página.

No se deben guardar credenciales reales en el repositorio. `package.json` define los comandos `pnpm dev`, `pnpm build` y `pnpm start`; el script `test` ejecuta la comprobación de formato de Prettier.

## Lectura sugerida para orientarse

1. `package.json` para ver dependencias y comandos.
2. `app/layout.tsx` para entender el marco global de la aplicación.
3. `app/page.tsx` y las rutas de `app/product/` y `app/search/` para seguir las páginas.
4. `lib/shopify/index.ts` y los archivos relacionados bajo `lib/shopify/` para entender la integración con Shopify.
5. `components/cart/` para seguir el estado y las acciones del carrito.

> El README del proyecto describe este repositorio como una plantilla archivada/deprecada de Next.js Commerce. Este documento describe la estructura que existe actualmente dentro de `client/`.
