import type { PlannerTask } from "../types/planner.types";

export const canStartPlannerTask = (task: PlannerTask): boolean =>
  task.status === "PENDING" &&
  Boolean(task.routineId) &&
  task.routine?.isAvailable === true &&
  task.session === null;

export const canResumePlannerTask = (task: PlannerTask): boolean =>
  task.status === "IN_PROGRESS" && task.session?.status === "IN_PROGRESS";

export const canViewPlannerWorkout = (task: PlannerTask): boolean =>
  task.status === "COMPLETED" && task.session?.status === "COMPLETED";

export const canMovePlannerTask = (task: PlannerTask): boolean =>
  task.status === "PENDING";

export const canEditPlannerTask = (task: PlannerTask): boolean =>
  task.status === "PENDING" || task.status === "SKIPPED";

export const canRemovePlannerTask = (task: PlannerTask): boolean =>
  task.status === "PENDING" || task.status === "SKIPPED";

export const canSkipPlannerTask = (task: PlannerTask): boolean =>
  task.status === "PENDING";

export const canRestorePlannerTask = (task: PlannerTask): boolean =>
  task.status === "SKIPPED";

export const canDuplicatePlannerTask = (task: PlannerTask): boolean =>
  task.type === "REST_DAY" ||
  (Boolean(task.routineId) && task.routine?.isAvailable === true);
