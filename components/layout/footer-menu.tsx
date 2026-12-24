"use client";

import clsx from "clsx";
import { Menu } from "lib/shopify/types";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

type FooterVisualStyle = "standard" | "editorial";

export function FooterMenuItem({
  item,
  visualStyle = "standard",
}: {
  item: Menu;
  visualStyle?: FooterVisualStyle;
}) {
  const pathname = usePathname();
  const [active, setActive] = useState(pathname === item.path);

  useEffect(() => {
    setActive(pathname === item.path);
  }, [pathname, item.path]);

  return (
    <li>
      <Link
        href={item.path}
        className={clsx(
          "block w-fit py-1.5 underline-offset-4 hover:underline",
          visualStyle === "editorial"
            ? "home-footer-link"
            : "text-lg text-neutral-500 hover:text-black dark:hover:text-neutral-300 md:text-sm",
          {
            "font-semibold text-[#102B50]": visualStyle === "editorial" && active,
            "text-black dark:text-neutral-300":
              visualStyle === "standard" && active,
          },
        )}
      >
        {item.title}
      </Link>
    </li>
  );
}

export default function FooterMenu({
  menu,
  visualStyle = "standard",
}: {
  menu: Menu[];
  visualStyle?: FooterVisualStyle;
}) {
  if (!menu.length) return null;

  return (
    <nav>
      <ul className="flex flex-col gap-0.5">
        {menu.map((item: Menu) => {
          return (
            <FooterMenuItem
              key={item.title}
              item={item}
              visualStyle={visualStyle}
            />
          );
        })}
      </ul>
    </nav>
  );
}
