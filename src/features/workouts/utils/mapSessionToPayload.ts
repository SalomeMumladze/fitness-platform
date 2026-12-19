import type {
  WorkoutSession,
  UpdateSessionPayload,
} from "../types/session.types";

export function mapSessionToPayload(
  session: WorkoutSession,
): UpdateSessionPayload {
  return {
    updatedAt: session.updatedAt,
    name: session.name.trim(),
    notes: session.notes?.trim() || null,

    exercises: session.exercises.map((exercise, exerciseIndex) => ({
      id: exercise.id,
      exerciseId: exercise.exerciseId,
      trackingType: exercise.trackingType,
      sortOrder: exerciseIndex,
      restSeconds: exercise.restSeconds,
      notes: exercise.notes?.trim() || null,

      sets: exercise.sets.map((set, setIndex) => ({
        id: set.id,
        sortOrder: setIndex,
        type: set.type,

        weight: set.weight,
        reps: set.reps,
        durationSeconds: set.durationSeconds,
        distanceMeters: set.distanceMeters,

        isCompleted: set.isCompleted,
      })),
    })),
  };
}
