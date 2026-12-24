import type { PlannerSchedulingPayload } from "../types/planner.types";
import { useState } from "react";

import { Alert, App, Button, Grid, Skeleton } from "antd";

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

import type { CollisionDetection } from "@dnd-kit/core";

import { sortableKeyboardCoordinates } from "@dnd-kit/sortable";

import { generatePath, useNavigate } from "react-router-dom";

import { PATHS } from "@/router/path";

import type { usePlannerCalendar } from "../hooks/usePlannerCalendar";
import { usePlannerFilters } from "../hooks/usePlannerFilters";
import type { useGetPlannerSettingsQuery } from "../api/plannerExtrasApi";
import { PlannerCalendarToolbar } from "./calendar/PlannerCalendarToolbar";
import { PlannerMonthView } from "./calendar/PlannerMonthView";
import { useWorkoutPlanner } from "../hooks/useWorkoutPlanner";
import { usePlannerWorkoutActions } from "../hooks/usePlannerWorkoutActions";

import { PlannerCalendar } from "./calendar/PlannerCalendar";

import { PlannerSidebar } from "./sidebar/PlannerSidebar";
import { PlannerDragOverlay } from "./PlannerDragOverlay";
import { PlannerWeeklySummary } from "./PlannerWeeklySummary";
import { ScheduleTaskDrawer } from "./ScheduleTaskDrawer";
import { PlannerTaskActionModal } from "./tasks/PlannerTaskActionModal";

import type {
  PlannerRoutineItem,
  PlannerTask,
  PlannerTaskAction,
  PlannerTaskActionState,
} from "../types/planner.types";

interface PlannerCalendarSectionProps {
  routines: PlannerRoutineItem[];
  routinesLoading?: boolean;
  routinesError?: boolean;
  week: ReturnType<typeof usePlannerCalendar>;
  settings: ReturnType<typeof useGetPlannerSettingsQuery>["data"];
}
const plannerCollisionDetection: CollisionDetection = (args) => {
  const collisions = pointerWithin(args);

  if (collisions.length) {
    const taskCollisions = collisions.filter(({ id }) =>
      String(id).startsWith("task:"),
    );

    return taskCollisions.length ? taskCollisions : collisions;
  }

  return rectIntersection(args);
};

export const PlannerCalendarSection = ({
  routines,
  routinesLoading,
  routinesError,
  week,
  settings,
}: PlannerCalendarSectionProps) => {
  const navigate = useNavigate();

  const { modal } = App.useApp();

  const screens = Grid.useBreakpoint();

  const isMobile = !screens.lg;

  const controller = useWorkoutPlanner(week.dateRange);

  const workoutActions = usePlannerWorkoutActions();
  const filters = usePlannerFilters(controller.tasks);
  const [routinesOpen, setRoutinesOpen] = useState(false);

  const [selectedDate, setSelectedDate] = useState<string | null>(null);

  const [taskAction, setTaskAction] = useState<PlannerTaskActionState | null>(
    null,
  );

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),

    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  const handleViewRoutine = (id: string) => {
    navigate(
      generatePath(PATHS.APP.ROUTINE_DETAILS, {
        id,
      }),
    );
  };

  const handleTaskAction = (action: PlannerTaskAction, task: PlannerTask) => {
    setTaskAction({
      action,
      task,
    });
  };

  const handleRemove = (id: string) => {
    const task = controller.tasks.find((item) => item.id === id);

    if (!task) return;

    modal.confirm({
      title: task.isRecurring ? "Remove this occurrence?" : "Remove workout?",

      content: task.isRecurring
        ? "Only this scheduled occurrence will be removed. Other recurring workouts will remain unchanged."
        : "This will remove the workout from your planner. Your original routine will not be deleted.",

      okText: "Remove",

      okButtonProps: {
        danger: true,
      },

      onOk: async () => {
        const success = await controller.removeTask(id);

        if (!success) {
          throw new Error("Workout removal failed");
        }
      },
    });
  };

  const handleSelectRoutine = async (
    routine: PlannerRoutineItem,
    scheduling: PlannerSchedulingPayload,
  ) => {
    if (!selectedDate) return;

    const success = await controller.scheduleRoutine(
      routine,
      selectedDate,
      undefined,
      scheduling,
    );

    if (success) {
      setSelectedDate(null);
    }
  };

  const disabled =
    controller.isBusy ||
    workoutActions.isStarting ||
    Boolean(controller.activeDrag);

  return (
    <div className="space-y-5 min-w-0">
      <PlannerCalendarToolbar
        calendar={week}
        filters={filters}
        disabled={disabled}
        onSchedule={() => setSelectedDate(week.date)}
        onToggleRoutines={() => setRoutinesOpen((v) => !v)}
        routinesOpen={routinesOpen}
        onRest={() => void controller.scheduleRestDay(week.date)}
        controller={controller}
        date={week.date}
        routines={routines}
        settings={settings}
      />

      {controller.isError ? (
        <Alert
          type="error"
          showIcon
          title="Failed to load planner"
          action={
            <Button size="small" onClick={controller.refetch}>
              Retry
            </Button>
          }
        />
      ) : controller.isLoading ? (
        <Skeleton active paragraph={{ rows: 10 }} />
      ) : (
        <>
          <PlannerWeeklySummary tasks={controller.tasks} />

          <DndContext
            sensors={sensors}
            collisionDetection={plannerCollisionDetection}
            onDragStart={controller.handleDragStart}
            onDragEnd={controller.handleDragEnd}
            onDragCancel={controller.handleDragCancel}
          >
            <div className="flex min-w-0 flex-col gap-4 2xl:flex-row">
              <div className="min-w-0 flex-1">
                {week.view === "month" ? (
                  <PlannerMonthView
                    days={week.days}
                    tasks={filters.filteredTasks}
                    date={week.date}
                    disabled={disabled}
                    onSelect={(date) => {
                      week.setDate(date);
                    }}
                    onAdd={setSelectedDate}
                  />
                ) : (
                  <PlannerCalendar
                    days={week.days}
                    tasks={filters.filteredTasks}
                    view={week.view}
                    controller={controller}
                    workoutActions={workoutActions}
                    onAdd={setSelectedDate}
                    onRemove={handleRemove}
                    onViewRoutine={handleViewRoutine}
                    onAction={handleTaskAction}
                  />
                )}
                {week.view === "month" && (
                  <div className="mt-4">
                    <PlannerCalendar
                      days={week.days.filter((day) => day.date === week.date)}
                      tasks={filters.filteredTasks}
                      view="day"
                      controller={controller}
                      workoutActions={workoutActions}
                      onAdd={setSelectedDate}
                      onRemove={handleRemove}
                      onViewRoutine={handleViewRoutine}
                      onAction={handleTaskAction}
                    />
                  </div>
                )}
              </div>

              {routinesOpen && !isMobile && (
                <aside className="min-w-0 2xl:w-64 2xl:shrink-0">
                  <PlannerSidebar
                    routines={routines}
                    loading={routinesLoading}
                    error={routinesError}
                    disabled={controller.isBusy || workoutActions.isStarting}
                  />
                </aside>
              )}
            </div>

            <DragOverlay>
              {controller.activeDrag && (
                <PlannerDragOverlay data={controller.activeDrag} />
              )}
            </DragOverlay>
          </DndContext>
        </>
      )}

      <ScheduleTaskDrawer
        settings={settings}
        date={selectedDate}
        routines={routines}
        loading={controller.isBusy || workoutActions.isStarting}
        routinesLoading={routinesLoading}
        routinesError={routinesError}
        onClose={() => setSelectedDate(null)}
        onSelect={handleSelectRoutine}
      />

      {taskAction && (
        <PlannerTaskActionModal
          key={`${taskAction.task.id}:${taskAction.action}`}
          state={taskAction}
          controller={controller}
          onClose={() => setTaskAction(null)}
        />
      )}
    </div>
  );
};
