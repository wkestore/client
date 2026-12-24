"use client";

import { useState, type FormEvent } from "react";
import {
  Check,
  CircleHelp,
  MessageCircle,
  Mail,
  MapPin,
  Paperclip,
  PackageCheck,
  Phone,
  Send,
  UserRound,
  X,
} from "lucide-react";
import { mockPurchases } from "lib/account/mock-purchases";
import { mockAccount } from "lib/account/mock-account";

const sections = [
  { id: "purchases", number: "01", title: "Mis compras", Icon: PackageCheck },
  { id: "account", number: "02", title: "Mi cuenta", Icon: UserRound },
  { id: "addresses", number: "03", title: "Direcciones", Icon: MapPin },
  { id: "help", number: "04", title: "Ayuda", Icon: CircleHelp },
] as const;

export function AccountDashboard() {
  const [active, setActive] =
    useState<(typeof sections)[number]["id"]>("purchases");
  const current = sections.find((section) => section.id === active)!;

  return (
    <div className="grid gap-10 lg:grid-cols-[250px_minmax(0,1fr)] lg:gap-14 xl:grid-cols-[280px_minmax(0,1fr)]">
      <nav
        aria-label="Menú de mi cuenta"
        className="self-start border-t border-[#C9D3DD] pt-4 lg:sticky lg:top-28"
      >
        <p className="mb-3 px-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#527392]">
          Mi espacio
        </p>
        <ul className="grid gap-1 sm:grid-cols-3 lg:grid-cols-1">
          {sections.map(({ id, number, title, Icon }) => (
            <li key={id}>
              <button
                type="button"
                onClick={() => setActive(id)}
                aria-current={active === id ? "page" : undefined}
                className={`group flex min-h-12 w-full items-center gap-3 border-l-2 px-3 text-left text-sm transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#D92F36] ${active === id ? "border-[#D92F36] bg-[#F1EDE4] text-[#102B50]" : "border-transparent text-[#466581] hover:border-[#D92F36] hover:bg-[#F1EDE4] hover:text-[#102B50]"}`}
              >
                <Icon
                  aria-hidden="true"
                  className="size-4 shrink-0 text-[#527392] group-hover:text-[#D92F36]"
                />
                <span className="flex-1">{title}</span>
                <span className="font-serif text-xs italic text-[#D92F36]">
                  {number}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <section aria-live="polite" className="min-w-0">
        <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#527392]">
          Tu espacio · {current.number}
        </p>
        <h2 className="mt-2 font-serif text-3xl tracking-[-0.03em] sm:text-4xl">
          {current.title}
        </h2>
        <div className="mt-8 border-y border-[#D4DCDF] py-7 sm:py-9">
          {active === "purchases" ? (
            <Purchases />
          ) : active === "account" ? (
            <AccountInfo />
          ) : active === "addresses" ? (
            <Addresses />
          ) : (
            <Help />
          )}
        </div>
      </section>
    </div>
  );
}

function DemoLabel() {
  return (
    <p className="mb-5 inline-flex border border-[#D8C9A5] bg-[#F0EBDD] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#66563B]">
      Contenido de ejemplo
    </p>
  );
}

function Purchases() {
  const money = new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0,
  });

  return (
    <>
      <DemoLabel />
      <div className="space-y-5">
        {mockPurchases.map((purchase) => (
          <article
            key={purchase.id}
            className="border border-[#D4DCDF] px-4 py-5 sm:px-5"
          >
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h3 className="font-serif text-xl">Pedido {purchase.id}</h3>
                <p className="mt-1 text-xs text-[#527392]">
                  Realizado el {purchase.date}
                </p>
              </div>
              <span
                className={`border px-3 py-1.5 text-xs ${purchase.status === "Entregado" ? "border-[#B7CDBB] bg-[#EAF1E9] text-[#3D6848]" : purchase.status === "En camino" ? "border-[#B8C8D8] bg-[#EAF1F7] text-[#355C7D]" : "border-[#D8C9A5] bg-[#F0EBDD] text-[#66563B]"}`}
              >
                {purchase.status}
              </span>
            </div>
            <ul className="mt-4 divide-y divide-[#E3E5E1] border-t border-[#E3E5E1]">
              {purchase.items.map((item) => (
                <li
                  key={`${purchase.id}-${item.title}`}
                  className="flex flex-wrap justify-between gap-2 py-3 text-sm"
                >
                  <span className="text-[#466581]">
                    {item.title}
                    {item.variant ? ` · ${item.variant}` : ""} × {item.quantity}
                  </span>
                  <span className="font-serif">
                    {money.format(item.unitPrice * item.quantity)}
                  </span>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#C9D3DD] pt-3 text-sm">
              <span className="text-xs text-[#527392]">
                {purchase.deliveryEstimate ?? "Pedido completado"}
              </span>
              <span className="font-serif text-lg">
                Total {money.format(purchase.total)}
              </span>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}

function AccountInfo() {
  const fields = [
    { label: "Nombre completo", value: mockAccount.name, Icon: UserRound },
    { label: "Correo electrónico", value: mockAccount.email, Icon: Mail },
    { label: "Teléfono", value: mockAccount.phone, Icon: Phone },
  ];

  return (
    <>
      <DemoLabel />
      <div className="grid gap-x-8 sm:grid-cols-2">
        {fields.map(({ label, value, Icon }) => (
          <div key={label} className="border-t border-[#D4DCDF] py-5">
            <dt className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#527392]">
              <Icon aria-hidden="true" className="size-4" />
              {label}
            </dt>
            <dd className="mt-2 break-words font-serif text-lg">{value}</dd>
          </div>
        ))}
        <div className="border-t border-[#D4DCDF] py-5">
          <dt className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#527392]">
            Cliente desde
          </dt>
          <dd className="mt-2 font-serif text-lg">{mockAccount.memberSince}</dd>
        </div>
      </div>
      <p className="mt-2 flex items-center gap-2 text-xs text-[#3D6848]">
        <Check aria-hidden="true" className="size-4" />
        {mockAccount.emailVerified
          ? "Correo verificado (ejemplo)"
          : "Correo pendiente de verificar"}
      </p>
      <p className="mt-5 text-sm leading-7 text-[#466581]">
        En la versión final podrás actualizar tus datos desde esta sección.
      </p>
    </>
  );
}

function Addresses() {
  return (
    <>
      <DemoLabel />
      <div className="flex items-start gap-4">
        <MapPin
          aria-hidden="true"
          className="mt-1 size-5 shrink-0 text-[#527392]"
        />
        <div>
          <h3 className="font-serif text-xl">Dirección de ejemplo</h3>
          <p className="mt-2 text-sm leading-7 text-[#466581]">
            Calle y número
            <br />
            Ciudad, departamento
            <br />
            Código postal
          </p>
        </div>
      </div>
      <p className="mt-6 text-sm leading-7 text-[#466581]">
        Aquí podrás guardar o actualizar tus direcciones de entrega.
      </p>
    </>
  );
}

function Help() {
  const [conversations, setConversations] = useState([
    {
      id: "CONV-208",
      title: "Estado de mi pedido",
      date: "Hoy",
      order: "WK-1048",
      messages: [
        {
          from: "support",
          text: "Hola, cuéntanos cómo podemos ayudarte con tu pedido.",
        },
      ],
    },
    {
      id: "CONV-193",
      title: "Consulta sobre Kénene",
      date: "18 dic",
      order: null,
      messages: [
        {
          from: "support",
          text: "Gracias por escribirnos. Con gusto resolvemos tus dudas.",
        },
      ],
    },
  ]);
  const [selectedId, setSelectedId] = useState("CONV-208");
  const [draft, setDraft] = useState("");
  const [attachedOrder, setAttachedOrder] = useState<string | null>(null);
  const [showOrders, setShowOrders] = useState(false);
  const selected = conversations.find(
    (conversation) => conversation.id === selectedId,
  )!;

  function sendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const text = draft.trim();
    if (!text && !attachedOrder) return;
    setConversations((current) =>
      current.map((conversation) =>
        conversation.id === selectedId
          ? {
              ...conversation,
              messages: [
                ...conversation.messages,
                {
                  from: "you",
                  text: text || `Consulta sobre el pedido ${attachedOrder}`,
                },
              ],
            }
          : conversation,
      ),
    );
    setDraft("");
    setAttachedOrder(null);
  }

  return (
    <div>
      <DemoLabel />
      <div className="grid border-y border-[#D4DCDF] md:grid-cols-[220px_minmax(0,1fr)]">
        <aside className="border-b border-[#D4DCDF] md:border-b-0 md:border-r">
          <div className="flex items-center justify-between px-4 py-4">
            <h3 className="font-serif text-lg">Conversaciones</h3>
            <MessageCircle
              aria-hidden="true"
              className="size-4 text-[#527392]"
            />
          </div>
          <ul className="flex gap-2 overflow-x-auto px-3 pb-3 md:flex-col md:overflow-visible md:px-0 md:pb-0">
            {conversations.map((conversation) => (
              <li key={conversation.id} className="min-w-48 md:min-w-0">
                <button
                  type="button"
                  onClick={() => setSelectedId(conversation.id)}
                  className={`w-full border-l-2 px-3 py-3 text-left transition-colors ${selectedId === conversation.id ? "border-[#D92F36] text-[#102B50]" : "border-transparent text-[#466581] hover:border-[#C9D3DD]"}`}
                >
                  <span className="block truncate text-sm font-medium">
                    {conversation.title}
                  </span>
                  <span className="mt-1 block text-[10px] text-[#527392]">
                    {conversation.date} · {conversation.id}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </aside>
        <div className="flex min-h-[420px] flex-col bg-[#FAF8F4]">
          <header className="flex items-center justify-between gap-4 border-b border-[#D4DCDF] px-4 py-4 sm:px-5">
            <div>
              <h3 className="font-serif text-lg">{selected.title}</h3>
              <p className="mt-1 text-[10px] text-[#527392]">
                Conversación {selected.id}
              </p>
            </div>
            <span className="text-xs text-[#527392]">Soporte W’ke</span>
          </header>
          <div
            aria-live="polite"
            className="flex-1 space-y-3 px-4 py-5 sm:px-5"
          >
            {selected.order ? (
              <p className="mx-auto w-fit border-y border-[#D4DCDF] px-3 py-2 text-[10px] text-[#466581]">
                Pedido adjunto · {selected.order}
              </p>
            ) : null}
            {selected.messages.map((message, index) => (
              <div
                key={`${selected.id}-${index}`}
                className={`max-w-[85%] border-b border-[#E3E5E1] pb-3 ${message.from === "you" ? "ml-auto text-right" : ""}`}
              >
                <p className="mb-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#527392]">
                  {message.from === "you" ? "Tú" : "Soporte"}
                </p>
                <p className="text-sm leading-6 text-[#466581]">
                  {message.text}
                </p>
              </div>
            ))}
          </div>
          <form
            onSubmit={sendMessage}
            className="border-t border-[#D4DCDF] p-3 sm:p-4"
          >
            {attachedOrder ? (
              <p className="mb-2 flex items-center gap-2 text-xs text-[#466581]">
                Pedido adjunto: {attachedOrder}
                <button
                  type="button"
                  aria-label="Quitar pedido adjunto"
                  onClick={() => setAttachedOrder(null)}
                >
                  <X aria-hidden="true" className="size-3.5" />
                </button>
              </p>
            ) : null}
            <label htmlFor="help-message" className="sr-only">
              Escribe tu mensaje
            </label>
            <textarea
              id="help-message"
              rows={2}
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              placeholder="Escribe tu mensaje…"
              className="w-full resize-y border-0 border-b border-[#C9D3DD] bg-transparent px-1 py-3 text-sm outline-none placeholder:text-[#8092A1] focus:border-[#D92F36]"
            />
            <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setShowOrders((value) => !value)}
                  className="inline-flex min-h-10 items-center gap-2 text-xs text-[#466581] hover:text-[#D92F36]"
                >
                  <Paperclip aria-hidden="true" className="size-4" />
                  Adjuntar pedido
                </button>
                {showOrders ? (
                  <ul className="absolute bottom-full left-0 z-10 mb-2 w-56 border-y border-[#D4DCDF] bg-[#FAF8F4]">
                    {mockPurchases.map((purchase) => (
                      <li key={purchase.id}>
                        <button
                          type="button"
                          onClick={() => {
                            setAttachedOrder(purchase.id);
                            setShowOrders(false);
                          }}
                          className="w-full px-3 py-2 text-left text-xs hover:bg-[#F1EDE4]"
                        >
                          {purchase.id} · {purchase.status}
                        </button>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
              <button
                type="submit"
                disabled={!draft.trim() && !attachedOrder}
                className="inline-flex min-h-10 items-center gap-2 border-b border-[#D92F36] px-2 text-xs font-semibold uppercase tracking-[0.08em] text-[#102B50] hover:text-[#D92F36] disabled:cursor-not-allowed disabled:opacity-40"
              >
                Enviar <Send aria-hidden="true" className="size-3.5" />
              </button>
            </div>
          </form>
        </div>
      </div>
      <p className="mt-3 text-xs leading-5 text-[#527392]">
        Vista de demostración: los mensajes no se envían a soporte ni se guardan
        al salir.
      </p>
    </div>
  );
}
