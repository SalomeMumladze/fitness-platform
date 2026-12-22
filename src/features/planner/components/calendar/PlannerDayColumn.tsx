import { Button, Typography, theme } from "antd";

import { Coffee, Plus } from "lucide-react";

import { useDroppable } from "@dnd-kit/core";

import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";

import { PLANNER_DND_IDS } from "../../constants/planner.constants";

import type {
  PlannerDay,
  PlannerDropData,
  PlannerTask,
} from "../../types/planner.types";

import type { PlannerTaskAction } from "../../types/planner.types";

import type { WorkoutPlannerController } from "../../hooks/useWorkoutPlanner";

import type { PlannerWorkoutActionsController } from "../../hooks/usePlannerWorkoutActions";

import { PlannerTaskCard } from "../tasks/PlannerTaskCard";

interface PlannerDayColumnProps {
  day: PlannerDay;
  tasks: PlannerTask[];
  controller: WorkoutPlannerController;
  onAdd: (date: string) => void;
  onRemove: (id: string) => void;
  onViewRoutine: (id: string) => void;
  workoutActions: PlannerWorkoutActionsController;
  onAction: (action: PlannerTaskAction, task: PlannerTask) => void;
}

export const PlannerDayColumn = ({
  day,
  tasks,
  controller,
  onAdd,
  onRemove,
  onViewRoutine,
  workoutActions,
  onAction,
}: PlannerDayColumnProps) => {
  const { token } = theme.useToken();

  const { setNodeRef, isOver } = useDroppable({
    id: PLANNER_DND_IDS.day(day.date),

    disabled: controller.isBusy || workoutActions.isStarting,

    data: {
      kind: "day",
      date: day.date,
    } satisfies PlannerDropData,
  });

  return (
    <div
      ref={setNodeRef}
      className="flex min-w-0 flex-col rounded-xl border"
      style={{
        backgroundColor: isOver ? token.colorPrimaryBg : token.colorFillAlter,

        borderColor:
          isOver || day.isToday
            ? token.colorPrimary
            : token.colorBorderSecondary,
      }}
    >
      <div
        className="flex items-center justify-between gap-2 rounded-t-xl p-3 xl:flex-col"
        style={{
          backgroundColor: day.isToday ? token.colorPrimaryBg : undefined,
        }}
      >
        <div className="flex items-center gap-2 xl:flex-col xl:gap-1">
          <Typography.Text type="secondary">{day.label}</Typography.Text>

          <div
            className="flex size-9 items-center justify-center rounded-full text-lg font-semibold"
            style={{
              backgroundColor: day.isToday ? token.colorPrimary : undefined,

              color: day.isToday ? token.colorTextLightSolid : token.colorText,
            }}
          >
            {day.dayNumber}
          </div>
        </div>

        <Typography.Text type="secondary" className="!text-xs">
          {tasks.length} {tasks.length === 1 ? "task" : "tasks"}
        </Typography.Text>
      </div>

      <div className="flex min-h-28 flex-1 flex-col gap-2 p-2 xl:min-h-80">
        <SortableContext
          items={tasks.map((task) => PLANNER_DND_IDS.task(task.id))}
          strategy={verticalListSortingStrategy}
        >
          {tasks.map((task) => (
            <PlannerTaskCard
              key={task.id}
              task={task}
              disabled={controller.isBusy}
              workoutActions={workoutActions}
              onRemove={onRemove}
              onStatusChange={controller.changeStatus}
              onViewRoutine={onViewRoutine}
              onAction={onAction}
            />
          ))}
        </SortableContext>

        {!tasks.length && (
          <div className="flex flex-1 flex-col items-center justify-center gap-2 py-5">
            <Coffee
              size={22}
              style={{
                color: token.colorTextTertiary,
              }}
            />

            <Typography.Text type="secondary" className="!text-xs">
              No tasks scheduled
            </Typography.Text>
          </div>
        )}

        <Button
          type="dashed"
          block
          size="small"
          disabled={controller.isBusy || workoutActions.isStarting}
          icon={<Plus size={14} />}
          onClick={() => onAdd(day.date)}
        >
          Add task
        </Button>
      </div>
    </div>
  );
};
