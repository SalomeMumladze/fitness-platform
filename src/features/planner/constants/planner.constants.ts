import type {
  PlannerTaskStatus,
  PlannerTaskType,
  PlannerWeekday,
} from "../types/planner.types";

export const MAX_TASKS_PER_DAY = 50;

export const PLANNER_DATE_FORMAT = "YYYY-MM-DD";

export const PLANNER_TASK_LABELS: Record<PlannerTaskType, string> = {
  WORKOUT: "Workout",
  REST_DAY: "Rest day",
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

export const PLANNER_VIEWS = ["week", "month", "day", "agenda"] as const;
export const PLANNER_TABS = [
  "calendar",
  "analytics",
  "programs",
  "recurring",
  "insights",
] as const;
export const PLANNER_REMINDER_OPTIONS = [0, 5, 15, 30, 60, 120, 1440, 10080];
export const MAX_PLANNER_RANGE_DAYS = 42;
export const MAX_PLANNER_ANALYTICS_DAYS = 366;
export const MAX_PLANNER_BULK_TASKS = 100;
export const MAX_PLANNER_NOTE_LENGTH = 5000;
export const MAX_PROGRAM_WEEKS = 52;
export const MAX_PROGRAM_WORKOUTS = 500;
