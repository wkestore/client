"use client";

import {
  Listbox,
  ListboxButton,
  ListboxOption,
  ListboxOptions,
} from "@headlessui/react";
import { Check, ChevronDown } from "lucide-react";
import type { ComponentPropsWithoutRef, Ref } from "react";

type TextFieldProps = Omit<ComponentPropsWithoutRef<"input">, "className"> & {
  label: string;
};

export function TextField({ label, ...inputProps }: TextFieldProps) {
  return (
    <label className="block min-w-0 border-b border-[#A7B7C6] py-3 focus-within:border-[#D92F36]">
      <span className="form-field-label block">{label}</span>
      <input
        {...inputProps}
        className="form-field-input mt-2 min-h-8 w-full appearance-none border-0 bg-transparent p-0 text-sm text-[#102B50] shadow-none outline-none ring-0 placeholder:text-[#8092A3] focus-visible:outline-none focus-visible:ring-0 sm:text-base"
      />
    </label>
  );
}

type MessageFieldProps = Omit<
  ComponentPropsWithoutRef<"textarea">,
  "className"
> & {
  label: string;
};

export function MessageField({ label, ...textareaProps }: MessageFieldProps) {
  return (
    <label className="mt-4 block min-w-0 border-b border-[#A7B7C6] py-3 focus-within:border-[#D92F36]">
      <span className="form-field-label block">{label}</span>
      <textarea
        {...textareaProps}
        className="mt-2 min-h-28 w-full resize-y bg-transparent text-sm leading-7 text-[#102B50] outline-none placeholder:text-[#8092A3] sm:text-base sm:leading-8"
      />
    </label>
  );
}

type SelectFieldProps = {
  label: string;
  name: string;
  value: string;
  options: readonly (string | { value: string; label: string })[];
  onChange: (value: string) => void;
  placeholder?: string;
  invalid?: boolean;
  errorId?: string;
  errorMessage?: string;
  buttonRef?: Ref<HTMLButtonElement>;
};

export function SelectField({
  label,
  name,
  value,
  options,
  onChange,
  placeholder = "Elige una opción",
  invalid = false,
  errorId,
  errorMessage = "Selecciona una opción.",
  buttonRef,
}: SelectFieldProps) {
  const selectedOption = options.find(
    (option) => (typeof option === "string" ? option : option.value) === value,
  );
  const selectedLabel =
    typeof selectedOption === "string"
      ? selectedOption
      : selectedOption?.label;

  return (
    <div
      className={`mt-4 min-w-0 border-b py-3 focus-within:border-[#D92F36] ${invalid ? "border-[#D92F36]" : "border-[#A7B7C6]"}`}
    >
      <span className="form-field-label block">{label}</span>
      <Listbox value={value} onChange={onChange} name={name} invalid={invalid}>
        <ListboxButton
          ref={buttonRef}
          aria-label={label}
          aria-invalid={invalid}
          aria-describedby={invalid ? errorId : undefined}
          className="mt-2 flex min-h-8 w-full cursor-pointer items-center justify-between gap-3 bg-transparent text-left text-sm text-[#102B50] focus-visible:outline-none focus-visible:ring-0 focus-visible:ring-offset-0 sm:text-base"
        >
          <span className={selectedLabel ? "text-[#102B50]" : "text-[#8092A3]"}>
            {selectedLabel || placeholder}
          </span>
          <ChevronDown aria-hidden="true" className="size-4 text-[#466581]" />
        </ListboxButton>
        <ListboxOptions
          anchor="bottom"
          className="z-50 mt-1 w-[var(--button-width)] rounded-sm border border-[#D4DCDF] bg-[#FAF8F4] p-1 shadow-lg focus:outline-none"
        >
          {options.map((option) => {
            const optionValue =
              typeof option === "string" ? option : option.value;
            const optionLabel =
              typeof option === "string" ? option : option.label;

            return (
              <ListboxOption
                key={optionValue}
                value={optionValue}
                className="flex cursor-pointer items-center justify-between px-3 py-2 text-sm text-[#102B50] data-focus:bg-[#F1EDE4] data-selected:text-[#D92F36] sm:text-base"
              >
                {({ selected }) => (
                  <>
                    {optionLabel}
                    {selected && (
                      <Check aria-hidden="true" className="size-4" />
                    )}
                  </>
                )}
              </ListboxOption>
            );
          })}
        </ListboxOptions>
      </Listbox>
      {invalid && errorId ? (
        <span id={errorId} className="sr-only">
          {errorMessage}
        </span>
      ) : null}
    </div>
  );
}
