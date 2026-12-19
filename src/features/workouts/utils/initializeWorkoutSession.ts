import type { WorkoutSession, SessionSet } from "../types/session.types";

const initializeSet = (set: SessionSet): SessionSet => {
  if (set.isCompleted) return set;

  const hasActualValues = [
    set.weight,
    set.reps,
    set.durationSeconds,
    set.distanceMeters,
  ].some((value) => value !== null);

  if (hasActualValues) return set;

  return {
    ...set,

    weight: set.plannedWeight,
    reps: set.plannedReps,
    durationSeconds: set.plannedDurationSeconds,
    distanceMeters: set.plannedDistanceMeters,
  };
};

export const initializeWorkoutSession = (
  session: WorkoutSession,
): WorkoutSession => ({
  ...session,

  exercises: session.exercises.map((exercise) => ({
    ...exercise,
    sets: exercise.sets.map(initializeSet),
  })),
});
