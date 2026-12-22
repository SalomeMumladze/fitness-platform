import type {
  PlannerTaskStatus,
  PlannerTaskType,
} from "../types/planner.types";

export const MAX_TASKS_PER_DAY = 50;

export const PLANNER_TASK_LABELS: Record<PlannerTaskType, string> = {
  WORKOUT: "Workout",
};

export const PLANNER_STATUS_LABELS: Record<PlannerTaskStatus, string> = {
  PENDING: "Scheduled",
  COMPLETED: "Completed",
  SKIPPED: "Skipped",
};

export const PLANNER_STATUS_COLORS: Record<PlannerTaskStatus, string> = {
  PENDING: "default",
  COMPLETED: "success",
  SKIPPED: "default",
};

export const PLANNER_DND_IDS = {
  routine: (id: string) => `routine:${id}`,
  task: (id: string) => `task:${id}`,
  day: (date: string) => `day:${date}`,
};
