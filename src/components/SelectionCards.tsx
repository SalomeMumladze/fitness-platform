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
  required?: boolean;
}

export const SelectionCards = <T extends string>({
  name,
  label,
  options,
  value,
  onChange,
  vertical = false,
  required = false,
}: SelectionCardsProps<T>) => (
  <div
    role="radiogroup"
    aria-label={label}
    aria-required={required}
    className={`grid grid-cols-1 gap-3 ${
      vertical ? "sm:grid-cols-3" : "sm:grid-cols-2"
    }`}
  >
    {options.map(({ value: option, label, description, icon: Icon }, index) => {
      const selected = value === option;
      const StatusIcon = selected ? CheckCircle2 : Circle;

      return (
        <label
          key={option}
          className={`relative block h-full cursor-pointer ${
            !vertical &&
            options.length % 2 !== 0 &&
            index === options.length - 1
              ? "sm:col-span-2"
              : ""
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
              ${
                selected
                  ? "border-primary bg-primary-light"
                  : "border-border bg-bg-surface hover:border-primary hover:bg-bg-muted"
              }
              ${
                vertical
                  ? "min-h-32 flex-col items-center justify-center text-center"
                  : "flex-col items-start"
              }`}
          >
            <StatusIcon
              size={18}
              aria-hidden="true"
              className={`absolute right-3 top-3 ${
                selected ? "text-primary" : "text-xlight"
              }`}
            />

            <div
              aria-hidden="true"
              className={`flex size-11 shrink-0 items-center justify-center
                rounded-xl transition-colors duration-200 ${
                  selected
                    ? "bg-primary text-inverse"
                    : "bg-bg-muted text-medium"
                }`}
            >
              <Icon size={vertical ? 24 : 22} strokeWidth={1.8} />
            </div>

            <div className={vertical ? "" : "pr-5"}>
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
    })}
  </div>
);
