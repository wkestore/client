"use client";

import { ReactNode, useEffect, useRef, useState } from "react";

export default function ScrollNavbar({ children }: { children: ReactNode }) {
  const [scrolled, setScrolled] = useState(false);
  const [visible, setVisible] = useState(true);
  const previousY = useRef(0);
  const scrollDistance = useRef(0);
  const direction = useRef<"up" | "down" | null>(null);

  useEffect(() => {
    const updateScrollState = () => {
      const currentY = Math.max(0, window.scrollY);
      const delta = currentY - previousY.current;

      setScrolled(currentY > 0);

      if (currentY <= 24) {
        setVisible(true);
        scrollDistance.current = 0;
        direction.current = null;
      } else if (delta !== 0) {
        const nextDirection = delta > 0 ? "down" : "up";
        if (direction.current !== nextDirection) {
          direction.current = nextDirection;
          scrollDistance.current = 0;
        }

        scrollDistance.current += Math.abs(delta);
        if (scrollDistance.current >= 14) {
          setVisible(nextDirection === "up");
          scrollDistance.current = 0;
        }
      }

      previousY.current = currentY;
    };

    previousY.current = window.scrollY;
    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  return (
    <nav
      data-site-navbar="true"
      data-visible={visible ? "true" : "false"}
      className={`sticky top-0 z-20 text-[#222831] backdrop-blur-sm transition-[translate,background-color] duration-500 ease motion-reduce:transition-none ${visible ? "translate-y-0" : "-translate-y-full"} ${scrolled ? "bg-[#fbf9f6]/90" : "bg-[#fbf9f6]"}`}
    >
      {children}
    </nav>
  );
}
