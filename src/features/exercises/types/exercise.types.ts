export type Language = "KA" | "EN";

export type ExerciseDifficulty = "BEGINNER" | "INTERMEDIATE" | "ADVANCED";

export type ExerciseMediaType = "IMAGE" | "VIDEO" | "GIF";

export type ExerciseMuscleRole = "PRIMARY" | "SECONDARY";

export type ExerciseLocation = "HOME" | "GYM" | "OUTDOORS";

export type ExerciseMechanic = "COMPOUND" | "ISOLATION";

export type ExerciseForce = "PUSH" | "PULL" | "STATIC";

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
  category: string | "ALL";
  muscleGroup: string | "ALL";
  equipment: string | "ALL";
  muscle: string | "ALL";
  difficulty: ExerciseDifficulty | "ALL";
  usage: ExerciseUsage;
  sort: ExerciseSort;
}
