# Respuesta del catálogo de la tienda

El catálogo usa un mock local mientras Shopify no está configurado. El mock
está en `lib/storefront/preview-products.ts` y sigue el tipo
`StorefrontCatalogResponse` de `lib/storefront/catalog-types.ts`.

Cuando el backend provea el catálogo, la respuesta esperada por el frontend es
un objeto JSON con esta forma:

```json
{
  "products": [
    {
      "id": "gid://shopify/Product/123456789",
      "title": "Riego medicinal W’ke",
      "description": "Descripción publicada del producto.",
      "image": "https://cdn.example.com/products/riego-medicinal.webp",
      "categoryIds": ["riegos"],
      "price": {
        "amount": "45000",
        "currencyCode": "COP"
      },
      "availableForSale": true,
      "href": "/product/riego-medicinal-wke",
      "updatedAt": "2026-12-19T12:00:00Z"
    }
  ]
}
```

## Campos

- `id`: identificador estable y único del producto.
- `title`, `description`: contenido que aparece en el catálogo.
- `image`: URL absoluta o ruta pública de la imagen principal; puede ser `null`
  si el producto todavía no tiene foto.
- `categoryIds`: categorías asignadas. Los identificadores actuales son
  `riegos`, `artesanias`, `plantas`, `kenene` y `arte`.
- `price`: `null` cuando no se debe mostrar un precio; si existe, `amount` es
  una cadena numérica y `currencyCode` es el código ISO de moneda.
- `availableForSale`: `true`, `false` o `null` si no se conoce.
- `href`: ruta interna de la ficha del producto, o `null` si no tiene una ficha
  navegable.
- `updatedAt`: fecha ISO 8601 para ordenar por más recientes.

El frontend deriva el conteo de cada categoría a partir de `categoryIds`. Las
imágenes de la respuesta mock usan los recursos locales existentes; los
productos de muestra no deben enviarse al carrito ni tratarse como productos
publicados.
