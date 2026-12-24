export type AccountPurchaseStatus =
  | "En preparación"
  | "En camino"
  | "Entregado";

export type AccountPurchase = {
  id: string;
  date: string;
  status: AccountPurchaseStatus;
  items: {
    title: string;
    variant?: string;
    quantity: number;
    unitPrice: number;
  }[];
  total: number;
  currency: "COP";
  deliveryEstimate?: string;
};

// Datos de demostración para construir la interfaz de Mis compras.
export const mockPurchases: AccountPurchase[] = [
  {
    id: "WK-1048",
    date: "12 dic 2026",
    status: "En preparación",
    items: [
      {
        title: "Riego medicinal W’ke",
        variant: "120 ml",
        quantity: 1,
        unitPrice: 80000,
      },
      { title: "Tejido de chambira", quantity: 1, unitPrice: 72000 },
    ],
    total: 152000,
    currency: "COP",
    deliveryEstimate: "Preparando tu pedido",
  },
  {
    id: "WK-1032",
    date: "28 nov 2026",
    status: "En camino",
    items: [{ title: "Kénene en gotas", quantity: 2, unitPrice: 48000 }],
    total: 96000,
    currency: "COP",
    deliveryEstimate: "En camino a su destino",
  },
  {
    id: "WK-0987",
    date: "04 oct 2026",
    status: "Entregado",
    items: [{ title: "Plantas aromáticas", quantity: 1, unitPrice: 18000 }],
    total: 18000,
    currency: "COP",
  },
];
