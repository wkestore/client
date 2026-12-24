"use client";

import clsx from "clsx";
import { ProductOption, ProductVariant } from "lib/shopify/types";
import { useRouter, useSearchParams } from "next/navigation";

type Combination = {
  id: string;
  availableForSale: boolean;
  [key: string]: string | boolean;
};

export function VariantSelector({
  options,
  variants,
}: {
  options: ProductOption[];
  variants: ProductVariant[];
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const hasNoOptionsOrJustOneOption =
    !options.length ||
    (options.length === 1 && options[0]?.values.length === 1);

  if (hasNoOptionsOrJustOneOption) {
    return null;
  }

  const combinations: Combination[] = variants.map((variant) => ({
    id: variant.id,
    availableForSale: variant.availableForSale,
    ...variant.selectedOptions.reduce(
      (accumulator, option) => ({
        ...accumulator,
        [option.name.toLowerCase()]: option.value,
      }),
      {},
    ),
  }));
  const defaultVariant =
    variants.find((variant) => variant.availableForSale) ?? variants[0];
  const selectedVariant =
    variants.find(
      (variant) =>
        variant.availableForSale &&
        variant.selectedOptions.every((selectedOption) => {
          const requestedValue = searchParams.get(
            selectedOption.name.toLowerCase(),
          );
          return !requestedValue || requestedValue === selectedOption.value;
        }),
    ) ?? defaultVariant;

  const updateOption = (name: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set(name, value);
    router.replace(`?${params.toString()}`, { scroll: false });
  };

  return options.map((option) => (
    <form key={option.id}>
      <dl className="mb-7">
        <dt className="home-field-label mb-3">
          Elige {option.name.toLowerCase()}
        </dt>
        <dd className="flex flex-wrap gap-2">
          {option.values.map((value) => {
            const optionNameLowerCase = option.name.toLowerCase();

            // Base option params on current searchParams so we can preserve any other param state.
            const optionParams: Record<string, string> = {};
            searchParams.forEach((v, k) => (optionParams[k] = v));
            optionParams[optionNameLowerCase] = value;

            // Filter out invalid options and check if the option combination is available for sale.
            const filtered = Object.entries(optionParams).filter(
              ([key, value]) =>
                options.find(
                  (option) =>
                    option.name.toLowerCase() === key &&
                    option.values.includes(value),
                ),
            );
            const isAvailableForSale = combinations.find((combination) =>
              filtered.every(
                ([key, value]) =>
                  combination[key] === value && combination.availableForSale,
              ),
            );

            // The option is active if it's in the selected options.
            const selectedValue =
              searchParams.get(optionNameLowerCase) ??
              selectedVariant?.selectedOptions.find(
                (selectedOption) =>
                  selectedOption.name.toLowerCase() === optionNameLowerCase,
              )?.value;
            const isActive = selectedValue === value;

            return (
              <button
                type="button"
                onClick={() => updateOption(optionNameLowerCase, value)}
                key={value}
                aria-disabled={!isAvailableForSale}
                disabled={!isAvailableForSale}
                title={`${option.name} ${value}${!isAvailableForSale ? " (Out of Stock)" : ""}`}
                className={clsx(
                  "flex min-h-11 min-w-[48px] items-center justify-center border bg-[#FAF8F4] px-4 py-2 text-sm text-[#102B50] transition-colors",
                  {
                    "border-[#D92F36] bg-[#F1EDE4]": isActive,
                    "border-[#AEBCC6] hover:border-[#D92F36]":
                      !isActive && isAvailableForSale,
                    "cursor-not-allowed border-[#D4DCDF] text-[#9CAAB2] line-through":
                      !isAvailableForSale,
                  },
                )}
              >
                {value}
              </button>
            );
          })}
        </dd>
      </dl>
    </form>
  ));
}
