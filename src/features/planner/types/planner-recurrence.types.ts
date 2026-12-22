import type {
  PlannerTaskType,
  PlannerWeekday,
  PlannerSchedule,
  PlannerSchedulingPayload,
} from "./planner.types";

export interface PlannerRecurrenceRoutine {
  id: string;
  name: string;
  isAvailable: boolean;
}

export interface PlannerRecurrence extends PlannerSchedule {
  generationStartDate: string | null;
  id: string;

  type: PlannerTaskType;

  title: string;
  description: string | null;

  routineId: string | null;
  routine: PlannerRecurrenceRoutine | null;

  weekdays: PlannerWeekday[];
  interval: number;

  startDate: string;
  endDate: string | null;

  isActive: boolean;

  createdAt: string;
  updatedAt: string;
}

export interface PlannerRecurrencesResponse {
  total: number;
  items: PlannerRecurrence[];
}

export interface CreatePlannerRecurrencePayload extends PlannerSchedulingPayload {
  routineId: string;

  description?: string;

  weekdays: PlannerWeekday[];
  interval?: number;

  startDate: string;
  endDate?: string | null;
}

export interface UpdatePlannerRecurrencePayload extends PlannerSchedulingPayload {
  description?: string | null;

  weekdays?: PlannerWeekday[];
  interval?: number;

  endDate?: string | null;

  isActive?: boolean;
}

export interface UpdatePlannerRecurrenceParams {
  id: string;
  data: UpdatePlannerRecurrencePayload;
}

export interface DeletePlannerRecurrenceResponse {
  id: string;
  deleted: boolean;
  isActive: boolean;
}
