import type { PlannerTask, PlannerDateRange } from "./planner.types";
export type PlannerView = "week" | "month" | "day" | "agenda";
export type PlannerTab =
  | "calendar"
  | "analytics"
  | "programs"
  | "recurring"
  | "insights";
export interface PlannerList<T> {
  total: number;
  items: T[];
}
export interface PlannerSettings {
  timezone: string;
  defaultWorkoutDuration: number;
  defaultReminderMinutes: number[];
  remindersEnabled: boolean;
  showMuscleLoad: boolean;
  showInsights: boolean;
  showRecovery: boolean;
}
export interface PlannerNoteKey {
  scope: "DAY" | "WEEK";
  date: string;
}
export interface PlannerNote extends PlannerNoteKey {
  id: string;
  content: string;
  createdAt: string;
  updatedAt: string;
}
export type PlannerNotePayload = PlannerNoteKey & { content: string };
export interface PlannerBulkPayload {
  action: "MOVE" | "DUPLICATE" | "SKIP" | "RESTORE" | "DELETE";
  taskIds: string[];
  targetDate?: string;
}
export interface PlannerBulkResponse {
  action: PlannerBulkPayload["action"];
  total: number;
  affectedIds: string[];
  items: PlannerTask[];
}
export interface PlannerReminder {
  id: string;
  taskId: string;
  minutesBefore: number;
  scheduledAt: string;
  sentAt: string | null;
  readAt: string | null;
  title: string;
  message: string;
  task: Pick<
    PlannerTask,
    "id" | "title" | "scheduledDate" | "scheduledTime" | "timezone"
  >;
}
export interface PlannerReminders extends PlannerList<PlannerReminder> {
  unreadCount: number;
}
export interface PlannerExportOptions extends PlannerDateRange {
  includeCompleted?: boolean;
  includeSkipped?: boolean;
  includeRestDays?: boolean;
  includeReminders?: boolean;
}
export interface PlannerInsight {
  id: string;
  type:
    | "MISSED_WORKOUT"
    | "CONSECUTIVE_TRAINING"
    | "MUSCLE_IMBALANCE"
    | "TRAINING_CONSISTENCY"
    | "RECOVERY"
    | "EMPTY_WEEK"
    | "PROGRAM_PROGRESS"
    | "READINESS";
  severity: "INFO" | "SUCCESS" | "WARNING";
  title: string;
  description: string;
  muscleIds?: string[];
  action?: {
    type:
      | "OPEN_CALENDAR"
      | "OPEN_ANALYTICS"
      | "OPEN_RECOVERY"
      | "OPEN_PROGRAM"
      | "OPEN_READINESS";
    resourceId?: string;
  };
}
export interface PlannerInsights
  extends PlannerDateRange, PlannerList<PlannerInsight> {
  enabled: boolean;
  generatedAt: string;
  summary?: { warnings: number; successes: number; information: number };
}
