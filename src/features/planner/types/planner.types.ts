export type PlannerTaskType = "WORKOUT";

export type PlannerTaskStatus =
  | "PENDING"
  | "COMPLETED"
  | "SKIPPED";

export interface PlannerRoutine {
  id: string;
  name: string;
  isAvailable: boolean;
  exerciseCount: number;
  setCount: number;
}

export interface PlannerTask {
  id: string;
  type: PlannerTaskType;
  status: PlannerTaskStatus;

  title: string;
  description: string | null;

  scheduledDate: string;
  sortOrder: number;

  routineId: string | null;
  routine: PlannerRoutine | null;

  completedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface PlannerDateRange {
  from: string;
  to: string;
}

export interface PlannerTasksResponse
  extends PlannerDateRange {
  total: number;
  items: PlannerTask[];
}

export interface CreatePlannerTaskPayload {
  type: "WORKOUT";
  routineId: string;
  scheduledDate: string;
  description?: string;
  sortOrder?: number;
}

export interface MovePlannerTaskPayload {
  scheduledDate: string;
  sortOrder: number;
}

export interface MovePlannerTaskParams {
  id: string;
  data: MovePlannerTaskPayload;
}

export interface UpdatePlannerTaskParams {
  id: string;
  data: {
    description?: string | null;
    status?: PlannerTaskStatus;
  };
}

export interface PlannerRoutineItem {
  id: string;
  name: string;
  exerciseCount: number;
  setCount: number;
}

export interface PlannerDay {
  date: string;
  label: string;
  dayNumber: number;
  isToday: boolean;
}

export type PlannerDragData =
  | {
      kind: "routine";
      routine: PlannerRoutineItem;
    }
  | {
      kind: "task";
      task: PlannerTask;
    };

export interface PlannerDropData {
  kind: "day" | "task";
  date: string;
  taskId?: string;
}