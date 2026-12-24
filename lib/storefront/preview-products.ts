import type { StorefrontCatalogResponse } from "lib/storefront/catalog-types";

export const previewRiegoPresentations = [
  { id: "preview-riego", volume: "60 ml", price: 40000 },
  { id: "preview-riego-120", volume: "120 ml", price: 80000 },
] as const;

// This fixture mirrors the response expected from the future catalog endpoint.
// Preview products and prices are illustrative; never pass them to cart actions.
export const mockStorefrontResponse: StorefrontCatalogResponse = {
  products: [
    {
      id: "preview-riego",
      title: "Riego medicinal W’ke",
      description:
        "Una preparación botánica que conecta el cuidado cotidiano con los saberes del territorio.",
      image: null,
      avatar: "drop",
      categoryIds: ["riegos"],
      price: { amount: "40000", currencyCode: "COP" },
      availableForSale: null,
      href: null,
      updatedAt: "",
    },
    {
      id: "preview-canasto",
      title: "Canasto artesanal",
      description:
        "Tejidos, formas y detalles que expresan el trabajo artesanal de la familia.",
      image: null,
      avatar: "basket",
      categoryIds: ["artesanias"],
      price: { amount: "95000", currencyCode: "COP" },
      availableForSale: null,
      href: null,
      updatedAt: "",
    },
    {
      id: "preview-kenene",
      title: "Kénene en gotas",
      description:
        "Una preparación del territorio, presentada en un frasco con gotero para el cuidado diario.",
      image: null,
      avatar: "leaf",
      categoryIds: ["kenene"],
      price: { amount: "48000", currencyCode: "COP" },
      availableForSale: null,
      href: null,
      updatedAt: "",
    },
    {
      id: "preview-plantas",
      title: "Plantas aromáticas",
      description:
        "Plantas y aromas que nos acercan a la naturaleza y a la vida del territorio.",
      image: null,
      avatar: "sprout",
      categoryIds: ["plantas"],
      price: { amount: "18000", currencyCode: "COP" },
      availableForSale: null,
      href: null,
      updatedAt: "",
    },
    {
      id: "preview-tejido",
      title: "Tejido de chambira",
      description: "Piezas tejidas a mano con fibras y saberes del territorio.",
      image: null,
      avatar: "basket",
      categoryIds: ["artesanias"],
      price: { amount: "72000", currencyCode: "COP" },
      availableForSale: null,
      href: null,
      updatedAt: "",
    },
    {
      id: "preview-botanica",
      title: "Selección botánica",
      description:
        "Una muestra de plantas y preparaciones inspiradas en el entorno natural.",
      image: null,
      avatar: "sprout",
      categoryIds: ["plantas"],
      price: { amount: "28000", currencyCode: "COP" },
      availableForSale: null,
      href: null,
      updatedAt: "",
    },
    {
      id: "preview-kenene-botanico",
      title: "Preparación Kénene",
      description: "Referencia de muestra para conocer la categoría Kénene.",
      image: null,
      avatar: "leaf",
      categoryIds: ["kenene"],
      price: { amount: "52000", currencyCode: "COP" },
      availableForSale: null,
      href: null,
      updatedAt: "",
    },
    {
      id: "preview-riego-botanico",
      title: "Riego de plantas",
      description:
        "Referencia de muestra dentro de las preparaciones botánicas W’ke.",
      image: null,
      avatar: "drop",
      categoryIds: ["riegos", "plantas"],
      price: { amount: "42000", currencyCode: "COP" },
      availableForSale: null,
      href: null,
      updatedAt: "",
    },
  ],
};

export const previewProducts = mockStorefrontResponse.products;
