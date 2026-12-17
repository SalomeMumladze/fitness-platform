interface MuscleOption {
  slug: string;
  parentSlug: string | null;
}

const BASIC_SVG_GROUPS: Record<string, string> = {
  "front-shoulders": "shoulders",
  "rear-shoulders": "shoulders",
  "traps-middle": "traps",
  quads: "quadriceps",
  lowerback: "lower-back",
};

export const resolveBasicMuscle = (
  id: string,
  muscles: readonly MuscleOption[],
): string => {
  const slug = BASIC_SVG_GROUPS[id] ?? id;

  return muscles.find((muscle) => muscle.slug === slug)?.parentSlug ?? slug;
};

export const isBasicMuscleSelected = (
  id: string,
  selected: readonly string[],
  muscles: readonly MuscleOption[],
): boolean => {
  const group = resolveBasicMuscle(id, muscles);

  return selected.some(
    (muscle) => resolveBasicMuscle(muscle, muscles) === group,
  );
};

export const toggleBasicMuscle = (
  id: string,
  selected: readonly string[],
  muscles: readonly MuscleOption[],
): string[] => {
  const group = resolveBasicMuscle(id, muscles);

  const isSelected = isBasicMuscleSelected(id, selected, muscles);

  return isSelected
    ? selected.filter((muscle) => resolveBasicMuscle(muscle, muscles) !== group)
    : [...selected, group];
};
