import type {
  PlannerDay,
  PlannerTask,
  PlannerTaskAction,
} from "../../types/planner.types";

import type { WorkoutPlannerController } from "../../hooks/useWorkoutPlanner";

import type { PlannerWorkoutActionsController } from "../../hooks/usePlannerWorkoutActions";

import { PlannerDayColumn } from "./PlannerDayColumn";

interface PlannerCalendarProps {
  days: PlannerDay[];
  view?: "week" | "day" | "agenda";
  tasks: PlannerTask[];

  controller: WorkoutPlannerController;

  workoutActions: PlannerWorkoutActionsController;

  onAdd: (date: string) => void;

  onRemove: (id: string) => void;

  onViewRoutine: (id: string) => void;

  onAction: (action: PlannerTaskAction, task: PlannerTask) => void;
}

export const PlannerCalendar = ({
  days,
  view = "week",
  tasks,
  controller,
  workoutActions,
  onAdd,
  onRemove,
  onViewRoutine,
  onAction,
}: PlannerCalendarProps) => {
  return (
    <div
      className={
        view === "week"
          ? "grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7 xl:gap-2 items-start"
          : "grid min-w-0 grid-cols-1 gap-3"
      }
    >
      {days.map((day) => {
        const dayTasks = tasks
          .filter((task) => task.scheduledDate === day.date)
          .sort((a, b) => a.sortOrder - b.sortOrder);

        return (
          <PlannerDayColumn
            key={day.date}
            day={day}
            tasks={dayTasks}
            controller={controller}
            workoutActions={workoutActions}
            onAdd={onAdd}
            onRemove={onRemove}
            onViewRoutine={onViewRoutine}
            onAction={onAction}
          />
        );
      })}
    </div>
  );
};
