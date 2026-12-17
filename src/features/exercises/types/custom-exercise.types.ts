import type {
  ExerciseDifficulty,
  ExerciseMechanic,
  ExerciseForce,
  ExerciseLocation,
} from "./exercise.types";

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