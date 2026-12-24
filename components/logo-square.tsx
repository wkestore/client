import clsx from "clsx";
import LogoIcon from "./icons/logo";

export default function LogoSquare({
  size,
  visualStyle = "standard",
}: {
  size?: "sm" | undefined;
  visualStyle?: "standard" | "editorial";
}) {
  return (
    <div
      className={clsx(
        "flex flex-none items-center justify-center border",
        visualStyle === "editorial"
          ? "border-[#D4DCDF] bg-[#F1EDE4]"
          : "border-neutral-200 bg-white dark:border-neutral-700 dark:bg-black",
        {
          "h-[40px] w-[40px] rounded-xl": !size,
          "h-[30px] w-[30px] rounded-lg": size === "sm",
        },
      )}
    >
      <LogoIcon
        style={visualStyle === "editorial" ? { fill: "#102B50" } : undefined}
        className={clsx({
          "h-[16px] w-[16px]": !size,
          "h-[10px] w-[10px]": size === "sm",
        })}
      />
    </div>
  );
}
