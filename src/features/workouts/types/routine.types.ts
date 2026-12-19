import type { Language } from "@/features/language/types/language.types";

import type { WorkoutExercise, WorkoutExercisePayload } from "./workout.types";

export interface WorkoutRoutine {
  id: string;
  name: string;
  description: string | null;
  exerciseCount: number;
  setCount: number;
  exercises: WorkoutExercise[];
  createdAt: string;
  updatedAt: string;
}

export interface RoutineFormValues {
  name: string;
  description: string;
  exercises: WorkoutExercise[];
}

export interface CreateRoutinePayload {
  name: string;
  description?: string;
  exercises: WorkoutExercisePayload[];
}

export type UpdateRoutinePayload = Partial<CreateRoutinePayload>;

export interface GetRoutineParams {
  id: string;
  language: Language;
}

export interface CreateRoutineParams {
  data: CreateRoutinePayload;
  language: Language;
}

export interface UpdateRoutineParams {
  id: string;
  data: UpdateRoutinePayload;
  language: Language;
}

export interface DeleteRoutineResponse {
  id: string;
  deleted: boolean;
}
