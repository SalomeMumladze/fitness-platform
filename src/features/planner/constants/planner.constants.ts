import type {
  PlannerTaskStatus,
  PlannerTaskType,
  PlannerWeekday,
} from "../types/planner.types";

export const MAX_TASKS_PER_DAY = 50;

export const PLANNER_DATE_FORMAT = "YYYY-MM-DD";

export const PLANNER_TASK_LABELS: Record<PlannerTaskType, string> = {
  WORKOUT: "Workout",
};

export const PLANNER_STATUS_LABELS: Record<PlannerTaskStatus, string> = {
  PENDING: "Scheduled",
  IN_PROGRESS: "In progress",
  COMPLETED: "Completed",
  SKIPPED: "Skipped",
};

export const PLANNER_STATUS_COLORS: Record<PlannerTaskStatus, string> = {
  PENDING: "default",
  IN_PROGRESS: "processing",
  COMPLETED: "success",
  SKIPPED: "default",
};

export const PLANNER_WEEKDAYS: {
  value: PlannerWeekday;
  label: string;
  shortLabel: string;
}[] = [
  { value: 1, label: "Monday", shortLabel: "Mon" },
  { value: 2, label: "Tuesday", shortLabel: "Tue" },
  { value: 3, label: "Wednesday", shortLabel: "Wed" },
  { value: 4, label: "Thursday", shortLabel: "Thu" },
  { value: 5, label: "Friday", shortLabel: "Fri" },
  { value: 6, label: "Saturday", shortLabel: "Sat" },
  { value: 7, label: "Sunday", shortLabel: "Sun" },
];

export const PLANNER_DND_IDS = {
  routine: (id: string) => `routine:${id}`,
  task: (id: string) => `task:${id}`,
  day: (date: string) => `day:${date}`,
};
