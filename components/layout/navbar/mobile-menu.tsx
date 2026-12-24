"use client";

import { Dialog, Transition } from "@headlessui/react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Fragment, Suspense, useEffect, useState } from "react";

import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import { Menu } from "lib/shopify/types";
import Search, { SearchSkeleton } from "./search";

type NavItem = { title: string; path: string };

export default function MobileMenu({
  menu,
  navItems,
}: {
  menu: Menu[];
  navItems: NavItem[];
}) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isOpen, setIsOpen] = useState(false);
  const openMobileMenu = () => setIsOpen(true);
  const closeMobileMenu = () => setIsOpen(false);
  const menuItems = [
    ...navItems,
    ...menu.filter(
      (item) => !navItems.some((navItem) => navItem.path === item.path),
    ),
  ];

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1280) {
        setIsOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [isOpen]);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname, searchParams]);

  return (
    <>
      <button
        onClick={openMobileMenu}
        aria-label="Abrir menú de navegación"
        aria-expanded={isOpen}
        className="flex h-10 w-10 cursor-pointer items-center justify-center text-[#102B50] transition-colors hover:text-[#D92F36]"
      >
        <Bars3Icon className="h-6 w-6 stroke-[1.5]" />
      </button>
      <Transition show={isOpen}>
        <Dialog onClose={closeMobileMenu} className="relative z-50">
          <Transition.Child
            as={Fragment}
            enter="transition-all ease-in-out duration-300"
            enterFrom="opacity-0 backdrop-blur-none"
            enterTo="opacity-100 backdrop-blur-[.5px]"
            leave="transition-all ease-in-out duration-200"
            leaveFrom="opacity-100 backdrop-blur-[.5px]"
            leaveTo="opacity-0 backdrop-blur-none"
          >
            <div className="fixed inset-0 bg-black/30" aria-hidden="true" />
          </Transition.Child>
          <Transition.Child
            as={Fragment}
            enter="transition-all ease-in-out duration-300"
            enterFrom="translate-x-[-100%]"
            enterTo="translate-x-0"
            leave="transition-all ease-in-out duration-200"
            leaveFrom="translate-x-0"
            leaveTo="translate-x-[-100%]"
          >
            <Dialog.Panel className="fixed inset-0 flex h-full w-full flex-col overflow-y-auto bg-[#FAF8F4] pb-6 text-[#102B50]">
              <div className="border-b border-[#D4DCDF] px-5 pb-5 pt-4">
                <div className="mb-5 flex items-center justify-between">
                  <span className="font-serif text-2xl">Menú</span>
                  <button
                    className="flex h-10 w-10 cursor-pointer items-center justify-center text-[#102B50] transition-colors hover:text-[#D92F36]"
                    onClick={closeMobileMenu}
                    aria-label="Cerrar menú de navegación"
                  >
                    <XMarkIcon className="h-6" />
                  </button>
                </div>

                <div className="mb-4 w-full">
                  <Suspense fallback={<SearchSkeleton />}>
                    <Search variant="mobile" />
                  </Suspense>
                </div>
              </div>
              <nav aria-label="Navegación principal" className="px-5 py-3">
                <ul className="flex w-full flex-col">
                  {menuItems.map((item) => {
                    const active = pathname === item.path;
                    return (
                      <li
                        key={`${item.path}-${item.title}`}
                        className="border-b border-[#D4DCDF] last:border-b-0"
                      >
                        <Link
                          href={item.path}
                          prefetch
                          onClick={closeMobileMenu}
                          aria-current={active ? "page" : undefined}
                          className={`flex min-h-14 items-center justify-between py-3 font-serif text-xl transition-colors hover:text-[#D92F36] ${active ? "text-[#D92F36]" : "text-[#102B50]"}`}
                        >
                          {item.title}
                          <span
                            aria-hidden="true"
                            className="font-sans text-sm"
                          >
                            ↗
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </nav>
            </Dialog.Panel>
          </Transition.Child>
        </Dialog>
      </Transition>
    </>
  );
}
