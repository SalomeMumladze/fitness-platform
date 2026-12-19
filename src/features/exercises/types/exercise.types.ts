import type { Language } from "@/features/language/types/language.types";
import type { ListView } from "@/shared/types/view.types";
import type { ExerciseTrackingType } from "../constants/exercise-tracking.constants";

export type { ExerciseTrackingType };

import type {
  EXERCISE_DIFFICULTIES,
  EXERCISE_MUSCLE_ROLES,
  EXERCISE_LOCATIONS,
  EXERCISE_MECHANICS,
  EXERCISE_FORCES,
  EXERCISE_SORT_OPTIONS,
} from "../constants/exercise.constants";
import type { ExerciseVisibility } from "./exercise-management.types";

export type { Language };

export type ExerciseDifficulty = Exclude<
  (typeof EXERCISE_DIFFICULTIES)[number],
  "ALL"
>;

export type ExerciseMuscleRole = Exclude<
  (typeof EXERCISE_MUSCLE_ROLES)[number],
  "ALL"
>;

export type ExerciseLocation = (typeof EXERCISE_LOCATIONS)[number];

export type ExerciseMechanic = Exclude<
  (typeof EXERCISE_MECHANICS)[number],
  "ALL"
>;

export type ExerciseForce = Exclude<(typeof EXERCISE_FORCES)[number], "ALL">;

export type ExerciseSort = (typeof EXERCISE_SORT_OPTIONS)[number];

export type ExerciseMediaType = "IMAGE" | "VIDEO" | "GIF";

export type ExerciseUsage = "ALL" | "USED" | "UNUSED";

export type ExerciseView = ListView;

// Filters

export interface ExerciseFilters {
  search: string;
  category: string;
  muscle: string[];
  equipment: string[];
  difficulty: ExerciseDifficulty | "ALL";
  muscleRole: ExerciseMuscleRole | "ALL";
  location: ExerciseLocation[];
  mechanic: ExerciseMechanic | "ALL";
  force: ExerciseForce | "ALL";
  usage: ExerciseUsage;
  sort?: ExerciseSort | null;
  favoritesOnly?: boolean;
  customOnly?: boolean;
  visibility: ExerciseVisibility;
}

export interface ExerciseSearchParams extends ExerciseFilters {
  page: number;
  view: ExerciseView;
}

export interface ExerciseRelation {
  slug: string;
  name: string;
}

export interface ExerciseCategory extends ExerciseRelation {
  id: string;
  description: string | null;
  imageUrl: string | null;
}

export interface Muscle extends ExerciseRelation {
  id: string;
  imageUrl: string | null;
}

export interface Equipment extends ExerciseRelation {
  id: string;
  imageUrl: string | null;
}

export interface ExerciseMuscle extends Muscle {
  role: ExerciseMuscleRole;
}

export interface ExerciseMedia {
  id: string;
  type: ExerciseMediaType;
  url: string;
  thumbnailUrl: string | null;
  duration: number | null;
  language: Language | null;
  sortOrder: number;
  isPrimary: boolean;
}

export interface ExerciseDetails {
  id: string;
  slug: string;
  name: string;
  description: string;

  difficulty: ExerciseDifficulty;
  trackingType: ExerciseTrackingType;
  mechanic: ExerciseMechanic | null;
  force: ExerciseForce | null;
  locations: ExerciseLocation[];

  category: ExerciseCategory;
  muscles: ExerciseMuscle[];
  equipment: Equipment[];
  media: ExerciseMedia[];

  instructions: string[];
  tips: string[];
  commonMistakes: string[];
  safetyNotes: string[];

  isCustom: boolean;
  isActive: boolean;
  ownerId: string | null;
}

export interface Exercise extends ExerciseDetails {
  isFavorite: boolean;
  usageCount: number;
  lastUsedAt: string | null;
}

export interface ExerciseListItem {
  id: string;
  slug: string;
  name: string;
  difficulty: ExerciseDifficulty;
  trackingType: ExerciseTrackingType;

  thumbnailUrl: string | null;
  videoUrl: string | null;

  category: ExerciseRelation;
  primaryMuscles: ExerciseRelation[];
  equipment: ExerciseRelation[];

  isCustom: boolean;
  isActive: boolean;
  ownerId: string | null;
}

export interface ExercisePagination {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface ExercisesResponse {
  items: ExerciseListItem[];
  meta: ExercisePagination;
}

export interface GetExercisesParams {
  language: Language;
  search?: string;
  category?: string;
  muscle?: string;
  equipment?: string;
  difficulty?: ExerciseDifficulty;
  muscleRole?: ExerciseMuscleRole;
  location?: string;
  mechanic?: ExerciseMechanic;
  force?: ExerciseForce;
  sort?: ExerciseSort;
  page?: number;
  limit?: number;
  favoritesOnly?: boolean;
  customOnly?: boolean;
  visibility: ExerciseVisibility;
}

export interface GetExerciseDetailsParams {
  id: string;
  language: Language;
}
