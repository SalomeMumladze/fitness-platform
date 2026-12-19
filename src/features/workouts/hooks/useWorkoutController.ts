import { useRef, useState } from "react";

import type { WorkoutSession } from "@/features/workouts/types/session.types";

import { useWorkoutSession } from "./useWorkoutSession";
import { useWorkoutAutosave } from "./useWorkoutAutosave";
import { useWorkoutTimer } from "./useWorkoutTimer";
import { useRestTimer } from "../../workouts/hooks/useRestTimer";
import { useSessionMutations } from "@/features/workouts/hooks/useSessionMutations";

export function useWorkoutController(initialSession: WorkoutSession) {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const submittingRef = useRef(false);

  const workout = useWorkoutSession(initialSession);

  const autosave = useWorkoutAutosave({
    session: workout.session,
    getSession: workout.getSession,
    enabled: !isSubmitting,
  });

  const timer = useWorkoutTimer(workout.session.startedAt);

  const restTimer = useRestTimer(initialSession.id);

  const mutations = useSessionMutations();

  const completeSet = (exerciseId: string, setId: string) => {
    if (submittingRef.current) {
      return false;
    }

    const exercise = workout
      .getSession()
      .exercises.find((item) => item.id === exerciseId);

    const set = exercise?.sets.find((item) => item.id === setId);

    if (!exercise || !set) {
      return false;
    }

    const wasCompleted = set.isCompleted;

    const success = workout.toggleSetCompleted(exerciseId, setId);

    if (success && !wasCompleted && exercise.restSeconds > 0) {
      restTimer.start(exerciseId, exercise.restSeconds);
    }

    return success;
  };

  const submit = async (action: "finish" | "cancel") => {
    if (submittingRef.current) {
      return;
    }

    submittingRef.current = true;
    setIsSubmitting(true);

    try {
      const updatedAt = await autosave.flush();

      const params = {
        id: workout.getSession().id,
        updatedAt,
      };

      const result =
        action === "finish"
          ? await mutations.finish(params)
          : await mutations.cancel(params);

      restTimer.stop();

      return result;
    } finally {
      submittingRef.current = false;
      setIsSubmitting(false);
    }
  };

  const finish = async () => {
    const current = workout.getSession();

    const hasCompletedSets = current.exercises.some((exercise) =>
      exercise.sets.some((set) => set.isCompleted),
    );

    if (!hasCompletedSets || !current.name.trim()) {
      throw new Error("Complete at least one set before finishing.");
    }

    return submit("finish");
  };

  const cancel = () => submit("cancel");

  return {
    ...workout,

    autosave,
    timer,
    restTimer,

    completeSet,

    finish,
    cancel,

    isSubmitting,

    isFinishing: mutations.isFinishing,
    isCancelling: mutations.isCancelling,
  };
}
