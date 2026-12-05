import type { Exercise, ExerciseFilters } from "../types/exercise.types";

export const filterExercises = (
  exercises: Exercise[],
  filters: ExerciseFilters,
): Exercise[] => {
  const search = filters.search.trim().toLowerCase();

  const result = exercises.filter((exercise) => {
    const matchesSearch = [
      exercise.name,
      exercise.description,
      exercise.category.name,
      ...exercise.muscles.map(({ name }) => name),
      ...exercise.equipment.map(({ name }) => name),
    ].some((value) => value.toLowerCase().includes(search));

    const matchesCategory =
      filters.category === "ALL" || exercise.category.slug === filters.category;

    const matchesMuscle =
      filters.muscleGroup === "ALL" ||
      exercise.muscles.some(({ slug }) => slug === filters.muscleGroup);

    const matchesEquipment =
      filters.equipment === "ALL" ||
      (filters.equipment === "BODYWEIGHT"
        ? exercise.equipment.length === 0
        : exercise.equipment.some(({ slug }) => slug === filters.equipment));

    const matchesDifficulty =
      filters.difficulty === "ALL" ||
      exercise.difficulty === filters.difficulty;

    const matchesUsage =
      filters.usage === "ALL" ||
      (filters.usage === "USED"
        ? exercise.usageCount > 0
        : exercise.usageCount === 0);

    return (
      matchesSearch &&
      matchesCategory &&
      matchesMuscle &&
      matchesEquipment &&
      matchesDifficulty &&
      matchesUsage
    );
  });

  return result.sort((a, b) => {
    switch (filters.sort) {
      case "NAME_DESC":
        return b.name.localeCompare(a.name);

      case "MOST_USED":
        return b.usageCount - a.usageCount;

      case "RECENTLY_USED":
        return (
          (b.lastUsedAt ? Date.parse(b.lastUsedAt) : 0) -
          (a.lastUsedAt ? Date.parse(a.lastUsedAt) : 0)
        );

      default:
        return a.name.localeCompare(b.name);
    }
  });
};
