import type { LucideIcon } from "lucide-react";
import { CheckCircle2, Circle } from "lucide-react";

export interface SelectionOption<T extends string> {
  value: T;
  label: string;
  description?: string;
  icon: LucideIcon;
}

interface SelectionCardsProps<T extends string> {
  name: string;
  label: string;
  options: readonly SelectionOption<T>[];
  value: T | null;
  onChange: (value: T) => void;
  vertical?: boolean;
  list?: boolean;
  required?: boolean;
}

export const SelectionCards = <T extends string>({
  name,
  label,
  options,
  value,
  onChange,
  vertical = false,
  list = false,
  required = false,
}: SelectionCardsProps<T>) => {
  const gridClass = list
    ? "grid-cols-1"
    : vertical
      ? "grid-cols-1 sm:grid-cols-3"
      : "grid-cols-1 sm:grid-cols-2";

  const cardClass = list
    ? "flex-row items-center"
    : vertical
      ? "min-h-32 flex-col items-center justify-center text-center"
      : "flex-col items-start";

  return (
    <div
      role="radiogroup"
      aria-label={label}
      aria-required={required}
      className={`grid gap-3 ${gridClass}`}
    >
      {options.map(
        ({ value: option, label, description, icon: Icon }, index) => {
          const selected = value === option;
          const StatusIcon = selected ? CheckCircle2 : Circle;

          const fullWidth =
            !list &&
            !vertical &&
            options.length % 2 !== 0 &&
            index === options.length - 1;

          return (
            <label
              key={option}
              className={`relative block h-full cursor-pointer ${
                fullWidth ? "sm:col-span-2" : ""
              }`}
            >
              <input
                type="radio"
                name={name}
                value={option}
                checked={selected}
                onChange={() => onChange(option)}
                className="peer sr-only"
              />

              <div
                className={`relative flex h-full gap-3 rounded-xl border p-4
                  transition-colors duration-200
                  peer-focus-visible:ring-2
                  peer-focus-visible:ring-primary
                  peer-focus-visible:ring-offset-2
                  ${cardClass}
                  ${
                    selected
                      ? "border-primary bg-primary-light"
                      : "border-border bg-bg-surface hover:border-primary hover:bg-bg-muted"
                  }`}
              >
                <StatusIcon
                  size={18}
                  aria-hidden="true"
                  className={`absolute right-3 ${
                    list ? "top-1/2 -translate-y-1/2" : "top-3"
                  } ${selected ? "text-primary" : "text-xlight"}`}
                />

                <div
                  aria-hidden="true"
                  className={`flex size-11 shrink-0 items-center
                    justify-center rounded-xl transition-colors
                    ${
                      selected
                        ? "bg-primary text-inverse"
                        : "bg-bg-muted text-medium"
                    }`}
                >
                  <Icon size={vertical ? 24 : 22} strokeWidth={1.8} />
                </div>

                <div className={vertical && !list ? "" : "pr-5"}>
                  <span
                    className={`block text-sm font-semibold ${
                      selected ? "text-primary" : "text-dark-text"
                    }`}
                  >
                    {label}
                  </span>

                  {description && (
                    <span className="mt-1 block text-xs leading-relaxed text-light">
                      {description}
                    </span>
                  )}
                </div>
              </div>
            </label>
          );
        },
      )}
    </div>
  );
};
