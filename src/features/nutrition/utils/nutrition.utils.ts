// Calculate a nutrient amount for the selected serving.
export const calculateNutrient = (
  amount: number | null,
  grams: number,
): number | null => {
  if (amount === null) return null;

  return (amount * grams) / 100;
};

// Format nutritional values without treating missing data as zero.
export const formatNutrient = (amount: number | null, unit = ""): string => {
  if (amount === null || !Number.isFinite(amount)) {
    return "—";
  }

  const formatted = new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 2,
  }).format(amount);

  return unit ? `${formatted} ${unit}` : formatted;
};
