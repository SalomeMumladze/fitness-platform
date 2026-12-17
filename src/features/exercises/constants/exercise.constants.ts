import type {
  ExerciseFilters,
  ExerciseSearchParams,
  ExerciseView,
} from "../types/exercise.types";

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

export const EXERCISE_VISIBILITIES = ["ACTIVE", "HIDDEN", "ALL"] as const;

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
  sort: null,
  favoritesOnly: false,
  customOnly: false,
  visibility: "ACTIVE",
};

export const DEFAULT_EXERCISE_VIEW: ExerciseView = "grid";

export const DEFAULT_EXERCISE_SEARCH_PARAMS: ExerciseSearchParams = {
  ...DEFAULT_EXERCISE_FILTERS,
  page: 1,
  view: DEFAULT_EXERCISE_VIEW,
};

export const EXERCISE_PAGE_SIZE = 30;

export const EXERCISE_SEARCH_DELAY = 400;

export const MUSCLE_COLORS: Record<string, string> = {
  chest: "from-red-400 to-rose-700",
  biceps: "from-emerald-400 to-green-700",
  triceps: "from-teal-400 to-cyan-700",
  shoulders: "from-purple-400 to-violet-700",
  forearms: "from-lime-400 to-green-700",

  lats: "from-blue-400 to-indigo-700",
  traps: "from-indigo-400 to-violet-700",
  "upper-back": "from-sky-400 to-blue-700",
  "lower-back": "from-cyan-400 to-blue-700",

  quadriceps: "from-orange-400 to-red-700",
  hamstrings: "from-amber-400 to-orange-700",
  glutes: "from-pink-400 to-rose-700",
  calves: "from-yellow-400 to-amber-700",
  abductors: "from-fuchsia-400 to-purple-700",
  adductors: "from-violet-400 to-purple-700",

  abs: "from-orange-400 to-amber-600",
  obliques: "from-amber-400 to-yellow-700",
  neck: "from-slate-400 to-slate-700",
};

export const CATEGORY_COLORS: Record<string, string> = {
  cardio: "from-red-400 to-orange-600",
  functional: "from-blue-400 to-violet-700",
  stretching: "from-teal-400 to-emerald-700",
  mobility: "from-cyan-400 to-teal-700",
  yoga: "from-purple-400 to-pink-600",
  pilates: "from-pink-400 to-purple-600",
  strength: "from-blue-400 to-indigo-700",
};

export const DEFAULT_EXERCISE_COLOR = "from-slate-400 to-slate-700";

export const DIFFICULTY_CONFIG = {
  BEGINNER: {
    label: "Beginner",
    color: "green",
  },
  INTERMEDIATE: {
    label: "Intermediate",
    color: "orange",
  },
  ADVANCED: {
    label: "Advanced",
    color: "red",
  },
} as const;

// Gradient resolver

export const getExerciseGradient = (
  muscle?: string,
  category?: string,
): string =>
  (muscle && MUSCLE_COLORS[muscle]) ||
  (category && CATEGORY_COLORS[category]) ||
  DEFAULT_EXERCISE_COLOR;
