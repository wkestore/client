# W’ke

Sitio de W’ke: una tienda y espacio editorial para presentar productos,
artesanías, arte y la historia del territorio. Está construido con Next.js y
Shopify Storefront API.

## Secciones

- `/`: portada con producto destacado, categorías, territorio, arte y contacto.
- `/tienda`: catálogo de productos.
- `/product/[handle]`: ficha de producto o de una obra.
- `/arte`: colección de obras disponibles.
- `/nuestra_historia` y `/nuestra-historia`: historia de W’ke.
- `/contacto`: información y formulario de contacto.
- `/cuenta`: vista de cuenta de muestra.
- `/search`: búsqueda y colecciones de Shopify.

## Requisitos

- Node.js compatible con Next.js 15.
- pnpm.
- Credenciales de Shopify Storefront API para usar el catálogo y carrito reales.

## Desarrollo local

Instalá las dependencias y creá un archivo local de entorno:

```bash
pnpm install
cp .env.example .env.local
```

En `.env.local`, configurá `SITE_NAME`, `SHOPIFY_STORE_DOMAIN` y
`SHOPIFY_STOREFRONT_ACCESS_TOKEN`. `SHOPIFY_REVALIDATION_SECRET` se usa para
proteger la ruta de revalidación. No subas `.env.local` ni publiques sus
secretos.

Iniciá el servidor:

```bash
pnpm dev
```

Abrí [http://localhost:3000](http://localhost:3000).

Si Shopify no está configurado, el sitio muestra productos de ejemplo y un
carrito de preview guardado en el navegador. Esos productos no se envían a
Shopify ni representan inventario publicado.

## Producción

```bash
pnpm build
pnpm start
```

Configurá las variables de entorno de Shopify y `SHOPIFY_REVALIDATION_SECRET`
en la plataforma de despliegue antes de publicar.

## Documentación del proyecto

- [Diseño y criterios visuales](docs/design.md)
- [Configuración de Shopify para obras](docs/art-shopify-setup.md)
- [Contrato de datos del catálogo](docs/storefront-api.md)
- [Guías para crear imágenes](docs/creacion-imagenes/README.md)
