export type MuscleGroup =
  | "CHEST"
  | "BACK"
  | "LEGS"
  | "SHOULDERS"
  | "ARMS"
  | "CORE"
  | "FULL_BODY";

export type Equipment =
  | "BODYWEIGHT"
  | "DUMBBELL"
  | "BARBELL"
  | "KETTLEBELL"
  | "MACHINE"
  | "CABLE"
  | "RESISTANCE_BAND";

export type ExerciseDifficulty = "BEGINNER" | "INTERMEDIATE" | "ADVANCED";

export type ExerciseSort =
  | "NAME_ASC"
  | "NAME_DESC"
  | "MOST_USED"
  | "RECENTLY_USED";

export type ExerciseUsage = "ALL" | "USED" | "UNUSED";

export interface Exercise {
  id: string;
  name: string;
  description: string;
  muscleGroup: MuscleGroup;
  secondaryMuscles: MuscleGroup[];
  equipment: Equipment;
  difficulty: ExerciseDifficulty;
  imageUrl: string | null;
  animationUrl: string | null;
  instructions: string[];
  isFavorite: boolean;
  usageCount: number;
  lastUsedAt: string | null;
}

export interface ExerciseFilters {
  search: string;
  muscleGroup: MuscleGroup | "ALL";
  equipment: Equipment | "ALL";
  difficulty: ExerciseDifficulty | "ALL";
  usage: ExerciseUsage;
  sort: ExerciseSort;
}
