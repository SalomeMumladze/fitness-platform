import { useState } from "react";

import {
  Alert,
  App,
  Button,
  Skeleton,
  Typography,
} from "antd";

import {
  DndContext,
  DragOverlay,
  PointerSensor,
  KeyboardSensor,
  pointerWithin,
  rectIntersection,
  useSensor,
  useSensors,
} from "@dnd-kit/core";

import type {
  CollisionDetection,
} from "@dnd-kit/core";

import {
  generatePath,
  useNavigate,
} from "react-router-dom";

import { PATHS } from "@/router/path";

import { usePlannerWeek } from "../hooks/usePlannerWeek";
import { useWorkoutPlanner } from "../hooks/useWorkoutPlanner";

import { PlannerCalendar } from "../components/calendar/PlannerCalendar";

import { PlannerWeekNavigation } from "../components/calendar/PlannerWeekNavigation";

import { PlannerSidebar } from "../components/sidebar/PlannerSidebar";

import { PlannerDragOverlay } from "../components/PlannerDragOverlay";

import { PlannerWeeklySummary } from "../components/PlannerWeeklySummary";

import { ScheduleTaskDrawer } from "../components/ScheduleTaskDrawer";

import type { PlannerRoutineItem } from "../types/planner.types";

interface PlannerPageProps {
  routines: PlannerRoutineItem[];
  routinesLoading?: boolean;
  routinesError?: boolean;
}

const plannerCollisionDetection: CollisionDetection = (
  args,
) => {
  const collisions = pointerWithin(args);

  if (collisions.length) {
    const taskCollisions = collisions.filter(
      ({ id }) => String(id).startsWith("task:"),
    );

    return taskCollisions.length
      ? taskCollisions
      : collisions;
  }

  return rectIntersection(args);
};

export const PlannerPage = ({
  routines,
  routinesLoading,
  routinesError,
}: PlannerPageProps) => {
  const navigate = useNavigate();

  const { modal } = App.useApp();

  const week = usePlannerWeek();

  const controller = useWorkoutPlanner(
    week.dateRange,
  );

  const [selectedDate, setSelectedDate] =
    useState<string | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),

    useSensor(KeyboardSensor),
  );

  const handleViewRoutine = (id: string) => {
    navigate(
      generatePath(PATHS.APP.ROUTINE_DETAILS, {
        id,
      }),
    );
  };

  const handleRemove = (id: string) => {
    modal.confirm({
      title: "Remove task?",
      content:
        "This will remove the task from your planner. Your original routine will not be deleted.",

      okText: "Remove",
      okButtonProps: { danger: true },

      onOk: () => controller.removeTask(id),
    });
  };

  const handleSelectRoutine = async (
    routine: PlannerRoutineItem,
  ) => {
    if (!selectedDate) return;

    await controller.scheduleRoutine(
      routine,
      selectedDate,
    );

    setSelectedDate(null);
  };

  const disabled =
    controller.isMutating ||
    controller.isFetching ||
    Boolean(controller.activeDrag);

  return (
    <div className="min-w-0 space-y-5">
      <div>
        <Typography.Title
          level={2}
          className="!mb-1"
        >
          Planner
        </Typography.Title>

        <Typography.Text type="secondary">
          Organize your week and stay consistent
          with your goals.
        </Typography.Text>
      </div>

      <PlannerWeekNavigation
        label={week.weekLabel}
        disabled={disabled}
        onPrevious={week.previousWeek}
        onNext={week.nextWeek}
        onToday={week.goToToday}
      />

      {controller.isError ? (
        <Alert
          type="error"
          showIcon
          title="Failed to load planner"
          action={
            <Button
              size="small"
              onClick={controller.refetch}
            >
              Retry
            </Button>
          }
        />
      ) : controller.isLoading ? (
        <Skeleton active paragraph={{ rows: 10 }} />
      ) : (
        <>
          <PlannerWeeklySummary
            tasks={controller.tasks}
          />

          <DndContext
            sensors={sensors}
            collisionDetection={
              plannerCollisionDetection
            }
            onDragStart={
              controller.handleDragStart
            }
            onDragEnd={
              controller.handleDragEnd
            }
            onDragCancel={
              controller.handleDragCancel
            }
          >
            <div className="flex min-w-0 flex-col gap-4 2xl:flex-row">
              <div className="min-w-0 flex-1">
                <PlannerCalendar
                  days={week.days}
                  tasks={controller.tasks}
                  controller={controller}
                  onAdd={setSelectedDate}
                  onRemove={handleRemove}
                  onViewRoutine={handleViewRoutine}
                />
              </div>

              <aside className="min-w-0 2xl:w-64 2xl:shrink-0">
                <PlannerSidebar
                  routines={routines}
                  loading={routinesLoading}
                  error={routinesError}
                  disabled={controller.isMutating}
                />
              </aside>
            </div>

            <DragOverlay>
              {controller.activeDrag && (
                <PlannerDragOverlay
                  data={controller.activeDrag}
                />
              )}
            </DragOverlay>
          </DndContext>
        </>
      )}

      <ScheduleTaskDrawer
        date={selectedDate}
        routines={routines}
        loading={controller.isMutating}
        onClose={() => setSelectedDate(null)}
        onSelect={handleSelectRoutine}
      />
    </div>
  );
};