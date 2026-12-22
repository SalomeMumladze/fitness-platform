import { useRef, useState } from "react";

import { App } from "antd";

import { generatePath, useNavigate } from "react-router-dom";

import { PATHS } from "@/router/path";

import { useLanguage } from "@/features/language/hooks/useLanguage";

import { useStartSessionMutation } from "@/features/workouts/api/sessionApi";

import type { PlannerTask } from "../types/planner.types";

import {
  canStartPlannerTask,
  canResumePlannerTask,
  canViewPlannerWorkout,
} from "../utils/planner-permissions.utils";

const isConflictError = (error: unknown): boolean =>
  typeof error === "object" &&
  error !== null &&
  "status" in error &&
  error.status === 409;

export const usePlannerWorkoutActions = () => {
  const navigate = useNavigate();

  const { message, modal } = App.useApp();

  const { language } = useLanguage();

  const [startSession] = useStartSessionMutation();

  const [startingTaskId, setStartingTaskId] = useState<string | null>(null);

  const requestLock = useRef(false);

  const openActiveWorkout = () => {
    navigate(PATHS.APP.WORKOUT_ACTIVE);
  };

  const startWorkout = async (task: PlannerTask): Promise<boolean> => {
    if (requestLock.current) {
      return false;
    }

    if (!canStartPlannerTask(task)) {
      message.warning("This workout cannot be started.");

      return false;
    }

    requestLock.current = true;

    setStartingTaskId(task.id);

    try {
      await startSession({
        language,

        data: {
          plannerTaskId: task.id,
        },
      }).unwrap();

      message.success("Workout started");

      openActiveWorkout();

      return true;
    } catch (error) {
      if (isConflictError(error)) {
        modal.confirm({
          title: "Unable to start workout",

          content:
            "Your workout state may have changed, or you may already have an active workout.",

          okText: "Open active workout",

          cancelText: "Cancel",

          onOk: openActiveWorkout,
        });
      } else {
        message.error("Failed to start workout. Please try again.");
      }

      return false;
    } finally {
      requestLock.current = false;

      setStartingTaskId(null);
    }
  };

  const resumeWorkout = (task: PlannerTask) => {
    if (!canResumePlannerTask(task)) {
      message.warning("No active workout is available.");

      return;
    }

    openActiveWorkout();
  };

  const viewWorkout = (task: PlannerTask) => {
    if (!canViewPlannerWorkout(task) || !task.session) {
      message.warning("Workout history is unavailable.");

      return;
    }

    navigate(
      generatePath(PATHS.APP.WORKOUT_HISTORY_DETAILS, {
        id: task.session.id,
      }),
    );
  };

  return {
    startingTaskId,

    isStarting: startingTaskId !== null,

    startWorkout,
    resumeWorkout,
    viewWorkout,
  };
};

export type PlannerWorkoutActionsController = ReturnType<
  typeof usePlannerWorkoutActions
>;
