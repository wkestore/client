"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

export default function NavLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  const pathname = usePathname();
  const currentPath = pathname.replace(/\/$/, "") || "/";
  const normalizedHref = href.replace(/\/$/, "") || "/";
  const active = currentPath === normalizedHref;

  return (
    <Link
      href={href}
      prefetch
      aria-current={active ? "page" : undefined}
      className={`relative cursor-pointer whitespace-nowrap py-2 text-[11px] font-semibold uppercase tracking-[0.045em] transition-colors hover:text-red-600 ${active ? "text-red-600 after:absolute after:left-1/2 after:-bottom-[3px] after:h-[2px] after:w-5 after:-translate-x-1/2 after:bg-[#D92F36]" : ""}`}
    >
      {children}
    </Link>
  );
}
