import type {
  ExerciseFilters,
  ExerciseSearchParams,
  ExerciseView,
} from "../types/exercise.types";

export const DEFAULT_EXERCISE_FILTERS: ExerciseFilters = {
  search: "",
  category: "ALL",
  muscle: "ALL",
  equipment: "ALL",
  difficulty: "ALL",
  usage: "ALL",
  sort: "NAME_ASC",
};

export const DEFAULT_EXERCISE_VIEW: ExerciseView = "grid";

export const DEFAULT_EXERCISE_SEARCH_PARAMS: ExerciseSearchParams = {
  ...DEFAULT_EXERCISE_FILTERS,
  page: 1,
  view: DEFAULT_EXERCISE_VIEW,
};

export const EXERCISE_DIFFICULTIES = [
  "ALL",
  "BEGINNER",
  "INTERMEDIATE",
  "ADVANCED",
] as const;

export const EXERCISE_SORT_OPTIONS = ["NAME_ASC", "NAME_DESC"] as const;

export const EXERCISE_VIEW_OPTIONS = ["grid", "list"] as const;

export const EXERCISE_PAGE_SIZE = 30;

export const EXERCISE_SEARCH_DELAY = 400;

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

export const SORT_OPTIONS = [
  { label: "Name A to Z", value: "NAME_ASC" },
  { label: "Name Z to A", value: "NAME_DESC" },
  { label: "Most used", value: "MOST_USED" },
  { label: "Recently used", value: "RECENTLY_USED" },
];

export const MUSCLE_GROUP_OPTIONS = [
  { label: "All", value: "ALL" },
  { label: "Chest", value: "CHEST" },
  { label: "Back", value: "BACK" },
  { label: "Legs", value: "LEGS" },
  { label: "Shoulders", value: "SHOULDERS" },
  { label: "Arms", value: "ARMS" },
  { label: "Core", value: "CORE" },
  { label: "Full Body", value: "FULL_BODY" },
];
