import type {
  ExerciseDifficulty,
  ExerciseMechanic,
  ExerciseForce,
  ExerciseLocation,
} from "./exercise.types";
import type { ExerciseTrackingType } from "../constants/exercise-tracking.constants";

export type CustomExerciseMediaType = "IMAGE" | "VIDEO";

export interface CustomExerciseMediaFiles {
  image: File | null;
  video: File | null;
}

export interface UploadCustomExerciseMediaParams {
  exerciseId: string;
  file: File;
  type: CustomExerciseMediaType;
}

export interface DeleteCustomExerciseMediaParams {
  exerciseId: string;
  type: CustomExerciseMediaType;
}

export interface CreateCustomExercisePayload {
  name: string;
  description: string;
  categoryId: string;
  difficulty: ExerciseDifficulty;
  mechanic?: ExerciseMechanic;
  force?: ExerciseForce;
  locations: ExerciseLocation[];
  primaryMuscleIds: string[];
  secondaryMuscleIds?: string[];
  equipmentIds?: string[];
  instructions?: string[];
  tips?: string[];
  commonMistakes?: string[];
  safetyNotes?: string[];
}

export interface CustomExerciseValues extends Omit<
  CreateCustomExercisePayload,
  "difficulty"
> {
  difficulty: ExerciseDifficulty | undefined;
  secondaryMuscleIds: string[];
  equipmentIds: string[];
  instructions: string[];
  tips: string[];
  commonMistakes: string[];
  safetyNotes: string[];
}

export interface UpdateCustomExerciseParams {
  id: string;
  data: Partial<CreateCustomExercisePayload>;
}

export interface CustomExerciseResponse {
  id: string;
}

export interface FavoriteExerciseResponse {
  exerciseId: string;
  isFavorite: boolean;
}

export interface ExerciseSelectOption {
  label: string;
  value: string;
}
