import type { ExerciseFilters } from "@/features/exercises/types/exercise.types";

export const INITIAL_EXERCISE_FILTERS: ExerciseFilters = {
  search: "",
  muscleGroup: "ALL",
  equipment: "ALL",
  difficulty: "ALL",
  usage: "ALL",
  sort: "NAME_ASC",
};

export const MUSCLE_GROUP_OPTIONS = [
  { label: "All", value: "ALL" },
  { label: "Chest", value: "CHEST" },
  { label: "Back", value: "BACK" },
  { label: "Legs", value: "LEGS" },
  { label: "Shoulders", value: "SHOULDERS" },
  { label: "Arms", value: "ARMS" },
  { label: "Core", value: "CORE" },
  { label: "Full Body", value: "FULL_BODY" },
] as const;

export const EQUIPMENT_OPTIONS = [
  { label: "All equipment", value: "ALL" },
  { label: "Bodyweight", value: "BODYWEIGHT" },
  { label: "Dumbbell", value: "DUMBBELL" },
  { label: "Barbell", value: "BARBELL" },
  { label: "Kettlebell", value: "KETTLEBELL" },
  { label: "Machine", value: "MACHINE" },
  { label: "Cable", value: "CABLE" },
  { label: "Resistance Band", value: "RESISTANCE_BAND" },
];

export const DIFFICULTY_OPTIONS = [
  { label: "All levels", value: "ALL" },
  { label: "Beginner", value: "BEGINNER" },
  { label: "Intermediate", value: "INTERMEDIATE" },
  { label: "Advanced", value: "ADVANCED" },
];

export const USAGE_OPTIONS = [
  { label: "Used and unused", value: "ALL" },
  { label: "Used", value: "USED" },
  { label: "Not tried yet", value: "UNUSED" },
];

export const SORT_OPTIONS = [
  { label: "Name A to Z", value: "NAME_ASC" },
  { label: "Name Z to A", value: "NAME_DESC" },
  { label: "Most used", value: "MOST_USED" },
  { label: "Recently used", value: "RECENTLY_USED" },
];
