import { ShoppingBagIcon } from "@heroicons/react/24/outline";
import clsx from "clsx";

export default function OpenCart({
  className,
  quantity,
}: {
  className?: string;
  quantity?: number;
}) {
  return (
    <div className="relative flex items-center justify-center text-current">
      <ShoppingBagIcon
        className={clsx(
          "h-7 w-7 stroke-[1.7] transition-all ease-in-out hover:scale-110",
          className,
        )}
      />
      <span className="sr-only">Carrito ({quantity ?? 0})</span>
    </div>
  );
}
