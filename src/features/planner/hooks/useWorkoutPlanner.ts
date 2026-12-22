import { useRef, useState } from "react";

import { App } from "antd";
import { useDispatch } from "react-redux";

import type { DragEndEvent, DragStartEvent } from "@dnd-kit/core";

import {
  plannerApi,
  useGetPlannerTasksQuery,
  useCreatePlannerTaskMutation,
  useMovePlannerTaskMutation,
  useDeletePlannerTaskMutation,
  useUpdatePlannerTaskMutation,
} from "../api/plannerApi";

import { MAX_TASKS_PER_DAY } from "../constants/planner.constants";

import type {
  PlannerDateRange,
  PlannerDragData,
  PlannerDropData,
  PlannerRoutineItem,
  PlannerTask,
  PlannerTaskStatus,
} from "../types/planner.types";

import type { AppDispatch } from "@/app/store";

export const useWorkoutPlanner = (dateRange: PlannerDateRange) => {
  const { message } = App.useApp();

  const dispatch = useDispatch<AppDispatch>();

  const [activeDrag, setActiveDrag] = useState<PlannerDragData | null>(null);

  const [isMutating, setIsMutating] = useState(false);

  const mutationLock = useRef(false);

  const query = useGetPlannerTasksQuery(dateRange, {
    refetchOnMountOrArgChange: true,
    refetchOnReconnect: true,
  });

  const tasks = query.currentData?.items ?? [];

  const [createTask] = useCreatePlannerTaskMutation();
  const [moveTask] = useMovePlannerTaskMutation();
  const [deleteTask] = useDeletePlannerTaskMutation();
  const [updateTask] = useUpdatePlannerTaskMutation();

  const runMutation = async (callback: () => Promise<void>) => {
    if (mutationLock.current) return;

    mutationLock.current = true;
    setIsMutating(true);

    try {
      await callback();
    } finally {
      mutationLock.current = false;
      setIsMutating(false);
    }
  };

  const getDayTasks = (date: string) =>
    tasks
      .filter((task) => task.scheduledDate === date)
      .sort((a, b) => a.sortOrder - b.sortOrder);

  const scheduleRoutine = async (
    routine: PlannerRoutineItem,
    date: string,
    sortOrder = getDayTasks(date).length,
  ) => {
    if (getDayTasks(date).length >= MAX_TASKS_PER_DAY) {
      message.warning("Maximum tasks per day reached.");
      return;
    }

    await runMutation(async () => {
      try {
        await createTask({
          type: "WORKOUT",
          routineId: routine.id,
          scheduledDate: date,
          sortOrder,
        }).unwrap();

        message.success("Workout scheduled");
      } catch {
        message.error("Failed to schedule workout");
      }
    });
  };

  const movePlannerTask = async (
    task: PlannerTask,
    date: string,
    sortOrder: number,
  ) => {
    if (task.status !== "PENDING") return;

    const sourceDate = task.scheduledDate;

    if (sourceDate !== date && getDayTasks(date).length >= MAX_TASKS_PER_DAY) {
      message.warning("Maximum tasks per day reached.");
      return;
    }

    if (sourceDate === date && task.sortOrder === sortOrder) {
      return;
    }

    await runMutation(async () => {
      const patch = dispatch(
        plannerApi.util.updateQueryData(
          "getPlannerTasks",
          dateRange,
          (draft) => {
            const moved = draft.items.find((item) => item.id === task.id);

            if (!moved) return;

            const sourceItems = draft.items
              .filter(
                (item) =>
                  item.scheduledDate === sourceDate && item.id !== task.id,
              )
              .sort((a, b) => a.sortOrder - b.sortOrder);

            const targetItems =
              sourceDate === date
                ? sourceItems
                : draft.items
                    .filter((item) => item.scheduledDate === date)
                    .sort((a, b) => a.sortOrder - b.sortOrder);

            moved.scheduledDate = date;

            targetItems.splice(
              Math.min(sortOrder, targetItems.length),
              0,
              moved,
            );

            if (sourceDate !== date) {
              sourceItems.forEach((item, index) => {
                item.sortOrder = index;
              });
            }

            targetItems.forEach((item, index) => {
              item.sortOrder = index;
            });
          },
        ),
      );

      try {
        await moveTask({
          id: task.id,
          data: {
            scheduledDate: date,
            sortOrder,
          },
        }).unwrap();
      } catch {
        patch.undo();

        message.error("Failed to move task. Please try again.");
      }
    });
  };

  const removeTask = async (id: string) => {
    await runMutation(async () => {
      try {
        await deleteTask(id).unwrap();
        message.success("Task removed");
      } catch {
        message.error("Failed to remove task");
      }
    });
  };

  const changeStatus = async (id: string, status: PlannerTaskStatus) => {
    await runMutation(async () => {
      try {
        await updateTask({
          id,
          data: { status },
        }).unwrap();
      } catch {
        message.error("Failed to update task");
      }
    });
  };

  const handleDragStart = (event: DragStartEvent) => {
    const data = event.active.data.current as PlannerDragData | undefined;

    setActiveDrag(data ?? null);
  };

  const handleDragCancel = () => {
    setActiveDrag(null);
  };

  const handleDragEnd = async (event: DragEndEvent) => {
    setActiveDrag(null);

    if (!event.over || mutationLock.current) return;

    const source = event.active.data.current as PlannerDragData | undefined;

    const target = event.over.data.current as PlannerDropData | undefined;

    if (!source || !target) return;

    if (source.kind === "task" && source.task.id === target.taskId) {
      return;
    }

    const targetTasks = getDayTasks(target.date).filter(
      (task) => source.kind !== "task" || task.id !== source.task.id,
    );

    const targetIndex = target.taskId
      ? targetTasks.findIndex((task) => task.id === target.taskId)
      : -1;

    const sortOrder = targetIndex >= 0 ? targetIndex : targetTasks.length;

    if (source.kind === "routine") {
      await scheduleRoutine(source.routine, target.date, sortOrder);

      return;
    }

    await movePlannerTask(source.task, target.date, sortOrder);
  };

  return {
    tasks,
    activeDrag,

    isMutating,
    isLoading: query.isLoading || (query.isFetching && !query.currentData),

    isFetching: query.isFetching,
    isError: query.isError,

    refetch: query.refetch,

    scheduleRoutine,
    movePlannerTask,
    removeTask,
    changeStatus,

    handleDragStart,
    handleDragEnd,
    handleDragCancel,
  };
};

export type WorkoutPlannerController = ReturnType<typeof useWorkoutPlanner>;
