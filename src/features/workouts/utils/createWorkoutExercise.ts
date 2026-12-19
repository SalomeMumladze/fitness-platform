import type { ExerciseListItem } from "@/features/exercises/types/exercise.types";

import {
  DEFAULT_REST_SECONDS,
  DEFAULT_SET_COUNT,
} from "../constants/workout.constants";

import type {
  ExerciseTrackingType,
  WorkoutExercise,
} from "../types/workout.types";

import { createWorkoutSet } from "./createWorkoutSet";

export function createWorkoutExercise(
  exercise: ExerciseListItem,
  sortOrder: number,
  trackingType: ExerciseTrackingType = exercise.trackingType ?? "WEIGHT_REPS",
): WorkoutExercise {
  return {
    id: crypto.randomUUID(),

    exerciseId: exercise.id,

    exercise: {
      id: exercise.id,
      slug: exercise.slug,
      name: exercise.name,
      isCustom: exercise.isCustom,
      isAvailable: exercise.isActive,
      thumbnailUrl: exercise.thumbnailUrl,
    },

    trackingType,
    sortOrder,
    restSeconds: DEFAULT_REST_SECONDS,
    notes: null,

    sets: Array.from({ length: DEFAULT_SET_COUNT }, (_, index) =>
      createWorkoutSet(trackingType, index),
    ),
  };
}
