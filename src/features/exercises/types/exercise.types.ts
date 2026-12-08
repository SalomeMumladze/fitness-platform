import type { Language } from "@/features/language/types/language.types";
import type { ListView } from "@/shared/types/view.types";

export type { Language };

export type ExerciseDifficulty = "BEGINNER" | "INTERMEDIATE" | "ADVANCED";

export type ExerciseMediaType = "IMAGE" | "VIDEO" | "GIF";

export type ExerciseMuscleRole = "PRIMARY" | "SECONDARY";

export type ExerciseLocation = "HOME" | "GYM" | "OUTDOORS";

export type ExerciseMechanic = "COMPOUND" | "ISOLATION";

export type ExerciseForce = "PUSH" | "PULL" | "STATIC";

export type ExerciseView = ListView;

export interface ExerciseSearchParams extends ExerciseFilters {
  page: number;
  view: ExerciseView;
}

export type ExerciseSort =
  | "NAME_ASC"
  | "NAME_DESC"
  | "MOST_USED"
  | "RECENTLY_USED";

export type ExerciseUsage = "ALL" | "USED" | "UNUSED";

export interface ExerciseCategory {
  id: string;
  slug: string;
  name: string;
  description: string | null;
  imageUrl: string | null;
}

export interface Muscle {
  id: string;
  slug: string;
  name: string;
  imageUrl: string | null;
}

export interface Equipment {
  id: string;
  slug: string;
  name: string;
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

export interface Exercise {
  id: string;
  slug: string;
  name: string;
  description: string;

  category: ExerciseCategory;
  difficulty: ExerciseDifficulty;
  mechanic: ExerciseMechanic | null;
  force: ExerciseForce | null;
  locations: ExerciseLocation[];

  muscles: ExerciseMuscle[];
  equipment: Equipment[];
  media: ExerciseMedia[];

  instructions: string[];
  tips: string[];
  commonMistakes: string[];
  safetyNotes: string[];

  isFavorite: boolean;
  usageCount: number;
  lastUsedAt: string | null;
}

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
  sort: ExerciseSort;
}

export interface ExerciseRelation {
  slug: string;
  name: string;
}

export interface ExerciseListItem {
  id: string;
  slug: string;
  name: string;
  difficulty: ExerciseDifficulty;
  thumbnailUrl: string | null;
  category: ExerciseRelation;
  primaryMuscles: ExerciseRelation[];
  equipment: ExerciseRelation[];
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
  sort?: "NAME_ASC" | "NAME_DESC";
  page?: number;
  limit?: number;
}

export interface ExerciseDetails {
  id: string;
  slug: string;
  name: string;
  description: string;

  difficulty: ExerciseDifficulty;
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
}

export interface GetExerciseDetailsParams {
  id: string;
  language: Language;
}

export interface ExerciseSearchParams extends ExerciseFilters {
  page: number;
  view: ExerciseView;
}
