interface SummaryItemProps {
  label: string;
  value: string | number | boolean | null | undefined;
}

export const SummaryItem = ({ label, value }: SummaryItemProps) => {
  const displayValue =
    typeof value === "boolean"
      ? value
        ? "Yes"
        : "No"
      : (value ?? "Not provided");

  return (
    <div className="min-w-0">
      <span className="mb-1 block text-xs text-light">{label}</span>

      <span className="block wrap-break-word text-sm font-medium text-dark-text">
        {displayValue}
      </span>
    </div>
  );
};
