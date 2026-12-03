interface NumberSelectionProps {
  name: string;
  label: string;
  options: readonly number[];
  value: number | null;
  onChange: (value: number) => void;
  formatLabel?: (value: number) => string;
}

export const NumberSelection = ({
  name,
  label,
  options,
  value,
  onChange,
  formatLabel = String,
}: NumberSelectionProps) => (
  <div
    role="radiogroup"
    aria-label={label}
    className="grid grid-cols-4 gap-2 sm:grid-cols-8"
  >
    {options.map((option) => {
      const selected = value === option;

      return (
        <label key={option} className="cursor-pointer">
          <input
            type="radio"
            name={name}
            value={option}
            checked={selected}
            onChange={() => onChange(option)}
            className="peer sr-only"
          />

          <span
            className={`flex h-11 items-center justify-center
              rounded-lg border text-sm font-semibold
              transition-colors duration-200
              peer-focus-visible:ring-2
              peer-focus-visible:ring-primary
              peer-focus-visible:ring-offset-2
              ${
                selected
                  ? "border-primary bg-primary text-inverse"
                  : "border-border bg-bg-surface text-medium hover:border-primary hover:bg-primary-light"
              }`}
          >
            {formatLabel(option)}
          </span>
        </label>
      );
    })}
  </div>
);
