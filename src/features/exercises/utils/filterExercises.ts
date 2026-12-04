import type { Exercise, ExerciseFilters } from "../types/exercise.types";

export const filterExercises = (
  exercises: Exercise[],
  filters: ExerciseFilters,
): Exercise[] => {
  const search = filters.search.trim().toLowerCase();

  const result = exercises.filter((exercise) => {
    const matchesSearch = [
      exercise.name,
      exercise.muscleGroup,
      ...exercise.secondaryMuscles,
    ].some((value) =>
      value.toLowerCase().replaceAll("_", " ").includes(search),
    );

    return (
      matchesSearch &&
      (filters.muscleGroup === "ALL" ||
        exercise.muscleGroup === filters.muscleGroup) &&
      (filters.equipment === "ALL" ||
        exercise.equipment === filters.equipment) &&
      (filters.difficulty === "ALL" ||
        exercise.difficulty === filters.difficulty) &&
      (filters.usage === "ALL" ||
        (filters.usage === "USED"
          ? exercise.usageCount > 0
          : exercise.usageCount === 0))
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
