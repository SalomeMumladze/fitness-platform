import { useMemo, useRef, useState } from "react";

import type { ExerciseListItem } from "@/features/exercises/types/exercise.types";

import type {
  WorkoutSession,
  SessionExercise,
  SessionSet,
  SessionSetValues,
} from "@/features/workouts/types/session.types";

import type { WorkoutSetType } from "@/features/workouts/types/workout.types";

import {
  MAX_SESSION_EXERCISES,
  MAX_SESSION_EXERCISE_SETS,
} from "@/features/workouts/constants/session.constants";

import {
  createSessionExercise,
  createSessionSet,
} from "@/features/workouts//utils/createSessionExercise";

import { calculateSessionSummary } from "@/features/exercises/utils/calculateSessionSummary";
import { validateSessionSet } from "@/features/exercises/validation/validateSessionSet";
import { mapSessionToPayload } from "@/features/workouts/utils/mapSessionToPayload";
import { initializeWorkoutSession } from "@/features/workouts/utils/initializeWorkoutSession";

export function useWorkoutSession(initialSession: WorkoutSession) {
  const [session, setSession] = useState(() =>
    initializeWorkoutSession(initialSession),
  );

  const sessionRef = useRef(session);

  const commit = (next: WorkoutSession) => {
    sessionRef.current = next;
    setSession(next);
  };

  const updateSession = (
    updater: (current: WorkoutSession) => WorkoutSession,
  ) => {
    commit(updater(sessionRef.current));
  };

  const updateExercises = (
    updater: (exercises: SessionExercise[]) => SessionExercise[],
  ) => {
    updateSession((current) => ({
      ...current,

      exercises: updater(current.exercises).map((exercise, sortOrder) => ({
        ...exercise,
        sortOrder,
      })),
    }));
  };

  const updateExercise = (
    exerciseId: string,
    updater: (exercise: SessionExercise) => SessionExercise,
  ) => {
    updateExercises((exercises) =>
      exercises.map((exercise) =>
        exercise.id === exerciseId ? updater(exercise) : exercise,
      ),
    );
  };

  const updateSets = (
    exerciseId: string,
    updater: (sets: SessionSet[]) => SessionSet[],
  ) => {
    updateExercise(exerciseId, (exercise) => ({
      ...exercise,

      sets: updater(exercise.sets).map((set, sortOrder) => ({
        ...set,
        sortOrder,
      })),
    }));
  };

  const setName = (name: string) => {
    updateSession((current) => ({
      ...current,
      name,
    }));
  };

  const setNotes = (notes: string | null) => {
    updateSession((current) => ({
      ...current,
      notes,
    }));
  };

  const addExercises = (exercises: ExerciseListItem[]) => {
    updateExercises((current) => {
      const remaining = MAX_SESSION_EXERCISES - current.length;

      if (remaining <= 0) {
        return current;
      }

      return [
        ...current,

        ...exercises
          .slice(0, remaining)
          .map((exercise, index) =>
            createSessionExercise(exercise, current.length + index),
          ),
      ];
    });
  };

  const removeExercise = (exerciseId: string) => {
    updateExercises((exercises) =>
      exercises.filter((exercise) => exercise.id !== exerciseId),
    );
  };

  const reorderExercises = (orderedIds: string[]) => {
    updateExercises((exercises) => {
      const exerciseMap = new Map(
        exercises.map((exercise) => [exercise.id, exercise]),
      );

      if (
        orderedIds.length !== exercises.length ||
        new Set(orderedIds).size !== exercises.length ||
        orderedIds.some((id) => !exerciseMap.has(id))
      ) {
        return exercises;
      }

      return orderedIds.map((id) => exerciseMap.get(id)!);
    });
  };

  const setExerciseNotes = (exerciseId: string, notes: string | null) => {
    updateExercise(exerciseId, (exercise) => ({
      ...exercise,
      notes,
    }));
  };

  const setRestSeconds = (exerciseId: string, restSeconds: number) => {
    if (
      !Number.isInteger(restSeconds) ||
      restSeconds < 0 ||
      restSeconds > 3600
    ) {
      return;
    }

    updateExercise(exerciseId, (exercise) => ({
      ...exercise,
      restSeconds,
    }));
  };

  const addSet = (exerciseId: string) => {
    updateSets(exerciseId, (sets) => {
      if (sets.length >= MAX_SESSION_EXERCISE_SETS) {
        return sets;
      }

      return [...sets, createSessionSet(sets.length)];
    });
  };

  const duplicateSet = (exerciseId: string, setId: string) => {
    updateSets(exerciseId, (sets) => {
      if (sets.length >= MAX_SESSION_EXERCISE_SETS) {
        return sets;
      }

      const index = sets.findIndex((set) => set.id === setId);

      const source = sets[index];

      if (!source) {
        return sets;
      }

      const duplicate: SessionSet = {
        ...createSessionSet(),

        type: source.type,
        weight: source.weight,
        reps: source.reps,

        durationSeconds: source.durationSeconds,

        distanceMeters: source.distanceMeters,
      };

      return [...sets.slice(0, index + 1), duplicate, ...sets.slice(index + 1)];
    });
  };

  const removeSet = (exerciseId: string, setId: string) => {
    updateSets(exerciseId, (sets) =>
      sets.length <= 1 ? sets : sets.filter((set) => set.id !== setId),
    );
  };

  const updateSetValues = (
    exerciseId: string,
    setId: string,
    values: Partial<SessionSetValues>,
  ) => {
    updateExercise(exerciseId, (exercise) => ({
      ...exercise,

      sets: exercise.sets.map((set) => {
        if (set.id !== setId) {
          return set;
        }

        const next = {
          ...set,
          ...values,
        };

        if (
          next.isCompleted &&
          !validateSessionSet(next, exercise.trackingType)
        ) {
          return {
            ...next,
            isCompleted: false,
            completedAt: null,
          };
        }

        return next;
      }),
    }));
  };

  const setSetType = (
    exerciseId: string,
    setId: string,
    type: WorkoutSetType,
  ) => {
    updateSets(exerciseId, (sets) =>
      sets.map((set) => (set.id === setId ? { ...set, type } : set)),
    );
  };

  const toggleSetCompleted = (exerciseId: string, setId: string): boolean => {
    const exercise = sessionRef.current.exercises.find(
      (item) => item.id === exerciseId,
    );

    const set = exercise?.sets.find((item) => item.id === setId);

    if (!exercise || !set) {
      return false;
    }

    const isCompleted = !set.isCompleted;

    if (isCompleted && !validateSessionSet(set, exercise.trackingType)) {
      return false;
    }

    updateSets(exerciseId, (sets) =>
      sets.map((item) =>
        item.id === setId
          ? {
              ...item,
              isCompleted,

              completedAt: isCompleted ? new Date().toISOString() : null,
            }
          : item,
      ),
    );

    return true;
  };

  const replaceSession = (next: WorkoutSession) => {
    commit(next);
  };

  const summary = useMemo(
    () => calculateSessionSummary(session.exercises),
    [session.exercises],
  );

  return {
    session,
    summary,

    getSession: () => sessionRef.current,

    getPayload: () => mapSessionToPayload(sessionRef.current),

    replaceSession,

    setName,
    setNotes,

    addExercises,
    removeExercise,
    reorderExercises,

    setExerciseNotes,
    setRestSeconds,

    addSet,
    duplicateSet,
    removeSet,

    updateSetValues,
    setSetType,
    toggleSetCompleted,

    canFinish: summary.completedSetCount > 0 && Boolean(session.name.trim()),

    canAddExercise: session.exercises.length < MAX_SESSION_EXERCISES,
  };
}
