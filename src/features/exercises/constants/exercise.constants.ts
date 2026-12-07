import type {
  ExerciseFilters,
  ExerciseSearchParams,
  ExerciseView,
} from "../types/exercise.types";

export const DEFAULT_EXERCISE_FILTERS: ExerciseFilters = {
  search: "",
  category: "ALL",
  muscle: [],
  equipment: [],
  difficulty: "ALL",
  muscleRole: "ALL",
  location: [],
  mechanic: "ALL",
  force: "ALL",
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

export const EXERCISE_MUSCLE_ROLES = ["ALL", "PRIMARY", "SECONDARY"] as const;

export const EXERCISE_LOCATIONS = ["HOME", "GYM", "OUTDOORS"] as const;

export const EXERCISE_MECHANICS = ["ALL", "COMPOUND", "ISOLATION"] as const;

export const EXERCISE_FORCES = ["ALL", "PUSH", "PULL", "STATIC"] as const;

export const EXERCISE_SORT_OPTIONS = ["NAME_ASC", "NAME_DESC"] as const;

export const EXERCISE_VIEW_OPTIONS = ["grid", "list"] as const;

export const EXERCISE_PAGE_SIZE = 30;

export const EXERCISE_SEARCH_DELAY = 400;
