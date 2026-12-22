import { Button, Typography, theme } from "antd";

import { Coffee, Plus } from "lucide-react";

import dayjs from "dayjs";

import type { PlannerTask, PlannerTaskAction } from "../../types/planner.types";

import type { WorkoutPlannerController } from "../../hooks/useWorkoutPlanner";

import type { PlannerWorkoutActionsController } from "../../hooks/usePlannerWorkoutActions";

import { PlannerMobileTaskCard } from "./PlannerMobileTaskCard";

interface PlannerMobileAgendaProps {
  date: string;
  tasks: PlannerTask[];

  controller: WorkoutPlannerController;
  workoutActions: PlannerWorkoutActionsController;

  onAdd: (date: string) => void;
  onRemove: (id: string) => void;
  onViewRoutine: (id: string) => void;

  onAction: (action: PlannerTaskAction, task: PlannerTask) => void;
}

export const PlannerMobileAgenda = ({
  date,
  tasks,
  controller,
  workoutActions,
  onAdd,
  onRemove,
  onViewRoutine,
  onAction,
}: PlannerMobileAgendaProps) => {
  const { token } = theme.useToken();

  const disabled = controller.isBusy || workoutActions.isStarting;

  const isToday = dayjs(date).isSame(dayjs(), "day");

  const sortedTasks = [...tasks].sort((a, b) => a.sortOrder - b.sortOrder);

  return (
    <section className="space-y-4" aria-label="Daily workout agenda">
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <Typography.Title level={4} className="!m-0">
              {dayjs(date).format("dddd")}
            </Typography.Title>

            {isToday && (
              <span
                className="rounded-md px-2 py-0.5 text-xs"
                style={{
                  backgroundColor: token.colorPrimaryBg,
                  color: token.colorPrimary,
                }}
              >
                Today
              </span>
            )}
          </div>

          <Typography.Text type="secondary" className="!text-xs">
            {dayjs(date).format("MMMM D")}
            {" · "}
            {tasks.length} {tasks.length === 1 ? "workout" : "workouts"}
          </Typography.Text>
        </div>

        <Button
          icon={<Plus size={20} />}
          disabled={disabled}
          aria-label="Schedule workout"
          onClick={() => onAdd(date)}
        />
      </div>

      {sortedTasks.length ? (
        <div className="space-y-3">
          {sortedTasks.map((task) => (
            <PlannerMobileTaskCard
              key={task.id}
              task={task}
              disabled={disabled}
              workoutActions={workoutActions}
              onRemove={onRemove}
              onStatusChange={controller.changeStatus}
              onViewRoutine={onViewRoutine}
              onAction={onAction}
            />
          ))}
        </div>
      ) : (
        <div
          className="
            flex min-h-44 flex-col items-center
            justify-center gap-3 rounded-2xl
            border border-dashed p-5 text-center
          "
          style={{
            backgroundColor: token.colorFillAlter,
            borderColor: token.colorBorderSecondary,
          }}
        >
          <div
            className="
              flex size-14 items-center
              justify-center rounded-full
            "
            style={{
              backgroundColor: token.colorFillSecondary,
              color: token.colorTextSecondary,
            }}
          >
            <Coffee size={25} strokeWidth={1.6} />
          </div>

          <div>
            <Typography.Text strong className="block">
              Rest day
            </Typography.Text>

            <Typography.Text type="secondary" className="!text-xs">
              No workouts scheduled for this day.
            </Typography.Text>
          </div>
        </div>
      )}

      <Button
        block
        size="large"
        type="dashed"
        disabled={disabled}
        icon={<Plus size={18} />}
        onClick={() => onAdd(date)}
        className="!h-12 !rounded-xl"
      >
        Schedule workout
      </Button>
    </section>
  );
};
