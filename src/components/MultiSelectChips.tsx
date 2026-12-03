import { Check, Plus } from "lucide-react";

interface MultiSelectOption {
  value: string;
  label: string;
}

interface MultiSelectChipsProps {
  options: readonly MultiSelectOption[];
  value: string[];
  onChange: (value: string[]) => void;
  exclusiveValue?: string;
  label: string;
}

export const MultiSelectChips = ({
  options,
  value,
  onChange,
  exclusiveValue,
  label,
}: MultiSelectChipsProps) => {
  const toggleOption = (option: string) => {
    if (value.includes(option)) {
      onChange(value.filter((item) => item !== option));
      return;
    }

    if (option === exclusiveValue) {
      onChange([option]);
      return;
    }

    onChange([...value.filter((item) => item !== exclusiveValue), option]);
  };

  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {options.map((option) => {
        const selected = value.includes(option.value);
        const Icon = selected ? Check : Plus;

        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={selected}
            onClick={() => toggleOption(option.value)}
            className={`inline-flex cursor-pointer items-center gap-2
              rounded-full border px-4 py-2 text-sm font-medium
              transition-colors duration-200
              focus-visible:outline-2 focus-visible:outline-offset-2
              focus-visible:outline-primary
              ${
                selected
                  ? "border-primary bg-primary-light text-primary"
                  : "border-border bg-bg-surface text-medium hover:border-primary hover:bg-bg-muted"
              }`}
          >
            <Icon size={16} aria-hidden="true" />
            {option.label}
          </button>
        );
      })}
    </div>
  );
};
