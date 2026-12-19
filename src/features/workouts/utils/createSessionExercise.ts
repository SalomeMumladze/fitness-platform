import type { ExerciseListItem } from "@/features/exercises/types/exercise.types";

import type { SessionExercise, SessionSet } from "../types/session.types";

import type { ExerciseTrackingType } from "../types/workout.types";

export function createSessionSet(sortOrder = 0): SessionSet {
  return {
    id: crypto.randomUUID(),
    sortOrder,
    type: "NORMAL",

    plannedWeight: null,
    plannedReps: null,
    plannedMaxReps: null,
    plannedDurationSeconds: null,
    plannedDistanceMeters: null,

    weight: 0,
    reps: null,
    durationSeconds: null,
    distanceMeters: null,

    isCompleted: false,
    completedAt: null,
  };
}

export function createSessionExercise(
  exercise: ExerciseListItem,
  sortOrder: number,
  trackingType: ExerciseTrackingType = exercise.trackingType ?? "WEIGHT_REPS",
): SessionExercise {
  return {
    id: crypto.randomUUID(),

    exerciseId: exercise.id,
    exerciseName: exercise.name,
    exerciseSlug: exercise.slug,

    trackingType,
    sortOrder,

    restSeconds: 90,
    notes: null,

    sets: [createSessionSet()],
  };
}
createSessionExercise