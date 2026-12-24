import CartModal from "components/cart/modal";
import { getMenu } from "lib/shopify";
import { UserIcon } from "@heroicons/react/24/outline";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import MobileMenu from "./mobile-menu";
import NavLink from "./nav-link";
import ScrollNavbar from "./scroll-navbar";
import Search, { SearchSkeleton } from "./search";

export async function Navbar() {
  const menu = await getMenu("next-js-frontend-header-menu");
  const navItems = [
    { title: "Inicio", path: "/" },
    { title: "Tienda", path: "/tienda" },
    { title: "Nuestra historia", path: "/nuestra_historia" },
    { title: "Arte", path: "/arte" },
    { title: "Contacto", path: "/contacto" },
  ];

  return (
    <ScrollNavbar>
      <div className="mx-auto flex h-[76px] max-w-[1600px] items-center justify-between px-5 sm:px-8 lg:px-[4.2%]">
        <div className="flex min-w-0 flex-1 items-center gap-7">
          <div className="shrink-0 xl:hidden">
            <Suspense fallback={null}>
              <MobileMenu menu={menu} navItems={navItems} />
            </Suspense>
          </div>
          <ul className="hidden items-center gap-7 xl:flex">
            {navItems.map((item) => (
              <li key={item.title}>
                <NavLink href={item.path}>{item.title}</NavLink>
              </li>
            ))}
          </ul>
        </div>

        <Link
          href="/"
          aria-label="Inicio"
          className="absolute left-1/2 flex h-[52px] w-[52px] -translate-x-1/2 cursor-pointer items-center justify-center"
        >
          <Image
            src="/logo3.png"
            alt="Logo W’ke"
            width={52}
            height={52}
            className="h-[52px] w-[52px] object-contain"
            priority
          />
        </Link>

        <div className="flex flex-1 items-center justify-end gap-1 sm:gap-5 lg:gap-7">
          <div className="flex items-center gap-2">
            <Suspense fallback={<SearchSkeleton />}>
              <Search />
            </Suspense>
          </div>
          <span className="hidden h-6 border-l border-slate-400 sm:block" />
          <Link
            href="/cuenta"
            aria-label="Mi cuenta"
            className="flex min-h-11 min-w-9 cursor-pointer items-center justify-center gap-2 text-[11px] font-semibold uppercase tracking-wide text-[#102B50] transition-colors hover:text-[#D92F36] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D92F36] sm:min-w-0"
          >
            <UserIcon aria-hidden="true" className="h-6 w-6 stroke-[1.7]" />
            <span className="hidden lg:inline">Cuenta</span>
          </Link>
          <span className="hidden h-6 border-l border-slate-400 sm:block" />
          <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wide">
            <CartModal />
            <span className="hidden lg:inline">Carrito</span>
          </div>
        </div>
      </div>
    </ScrollNavbar>
  );
}
