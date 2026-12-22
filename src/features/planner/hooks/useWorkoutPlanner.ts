import { useRef, useState } from "react";

import { useExecutePlannerBulkMutation } from "../api/plannerExtrasApi";
import type { PlannerBulkPayload } from "../types/planner-advanced.types";

import { App } from "antd";

import type { DragEndEvent, DragStartEvent } from "@dnd-kit/core";

import {
  useGetPlannerTasksQuery,
  useCreatePlannerTaskMutation,
  useMovePlannerTaskMutation,
  useDeletePlannerTaskMutation,
  useUpdatePlannerTaskMutation,
} from "../api/planner.api";

import {
  useDuplicatePlannerTaskMutation,
  useCopyPlannerWeekMutation,
} from "../api/plannerActions.api";

import { MAX_TASKS_PER_DAY } from "../constants/planner.constants";

import {
  canMovePlannerTask,
  canEditPlannerTask,
  canRemovePlannerTask,
  canDuplicatePlannerTask,
  canSkipPlannerTask,
  canRestorePlannerTask,
} from "../utils/planner-permissions.utils";

import { getPlannerErrorMessage } from "../utils/planner-error.utils";

import type {
  PlannerDateRange,
  PlannerDragData,
  PlannerDropData,
  PlannerRoutineItem,
  PlannerTask,
  PlannerEditableStatus,
  CopyPlannerWeekPayload,
  PlannerSchedulingPayload,
  UpdatePlannerTaskPayload,
} from "../types/planner.types";

export const useWorkoutPlanner = (dateRange: PlannerDateRange) => {
  const { message } = App.useApp();

  const mutationLock = useRef(false);

  const [isMutating, setIsMutating] = useState(false);

  const [activeDrag, setActiveDrag] = useState<PlannerDragData | null>(null);

  const query = useGetPlannerTasksQuery(dateRange, {
    refetchOnMountOrArgChange: true,
    refetchOnReconnect: true,
  });

  const tasks = query.currentData?.items ?? [];

  const [createTask] = useCreatePlannerTaskMutation();

  const [moveTask] = useMovePlannerTaskMutation();

  const [deleteTask] = useDeletePlannerTaskMutation();

  const [updateTask] = useUpdatePlannerTaskMutation();

  const [duplicateTask] = useDuplicatePlannerTaskMutation();

  const [copyWeekMutation] = useCopyPlannerWeekMutation();

  const [executeBulkMutation] = useExecutePlannerBulkMutation();

  const isBusy = isMutating || query.isFetching;

  const runMutation = async (
    callback: () => Promise<unknown>,
    successMessage: string,
    errorMessage: string,
  ): Promise<boolean> => {
    if (mutationLock.current || query.isFetching) {
      return false;
    }

    mutationLock.current = true;
    setIsMutating(true);

    try {
      await callback();

      message.success(successMessage);

      return true;
    } catch (error) {
      message.error(getPlannerErrorMessage(error, errorMessage));

      return false;
    } finally {
      try {
        await query.refetch();
      } catch {
        // Query error state handles refresh failures.
      } finally {
        mutationLock.current = false;
        setIsMutating(false);
      }
    }
  };

  const getDayTasks = (date: string) =>
    tasks
      .filter((task) => task.scheduledDate === date)
      .sort((a, b) => a.sortOrder - b.sortOrder);

  const findTask = (id: string) => tasks.find((task) => task.id === id);

  const isDateInRange = (date: string) =>
    date >= dateRange.from && date < dateRange.to;

  const hasDayCapacity = (date: string) => {
    if (!isDateInRange(date)) {
      return true;
    }

    if (getDayTasks(date).length >= MAX_TASKS_PER_DAY) {
      message.warning("Maximum tasks per day reached.");

      return false;
    }

    return true;
  };

  const scheduleRoutine = async (
    routine: PlannerRoutineItem,
    date: string,
    sortOrder?: number,
    scheduling?: PlannerSchedulingPayload,
  ): Promise<boolean> => {
    if (!hasDayCapacity(date)) {
      return false;
    }

    return runMutation(
      () =>
        createTask({
          ...scheduling,
          type: "WORKOUT",
          routineId: routine.id,
          scheduledDate: date,
          sortOrder,
        }).unwrap(),

      "Workout scheduled",
      "Failed to schedule workout",
    );
  };

  const scheduleRestDay = async (date: string, description?: string) => {
    if (!hasDayCapacity(date)) return false;
    return runMutation(
      () =>
        createTask({
          type: "REST_DAY",
          scheduledDate: date,
          description,
        }).unwrap(),
      "Rest day scheduled",
      "Failed to schedule rest day",
    );
  };

  const updateTaskDetails = async (
    id: string,
    data: UpdatePlannerTaskPayload,
  ) => {
    const task = findTask(id);
    if (!task || !canEditPlannerTask(task)) return false;
    return runMutation(
      () => updateTask({ id, data }).unwrap(),
      "Task updated",
      "Failed to update task",
    );
  };

  const executeBulk = async (data: PlannerBulkPayload) => {
    if (!data.taskIds.length || data.taskIds.length > 100) return false;
    return runMutation(
      () => executeBulkMutation(data).unwrap(),
      "Tasks updated",
      "Failed to update tasks",
    );
  };

  const movePlannerTask = async (
    task: PlannerTask,
    date: string,
    sortOrder?: number,
  ): Promise<boolean> => {
    const currentTask = findTask(task.id);

    if (!currentTask || !canMovePlannerTask(currentTask)) {
      return false;
    }

    const isSameDay = currentTask.scheduledDate === date;

    if (!isSameDay && !hasDayCapacity(date)) {
      return false;
    }

    const targetTasks = getDayTasks(date).filter(
      (item) => item.id !== currentTask.id,
    );

    const targetOrder =
      sortOrder ??
      (isDateInRange(date) ? targetTasks.length : MAX_TASKS_PER_DAY - 1);

    if (isSameDay && currentTask.sortOrder === targetOrder) {
      return true;
    }

    return runMutation(
      () =>
        moveTask({
          id: currentTask.id,

          data: {
            scheduledDate: date,
            sortOrder: targetOrder,
          },
        }).unwrap(),

      "Workout moved",
      "Failed to move workout",
    );
  };

  const editTask = async (
    id: string,
    description: string | null,
  ): Promise<boolean> => {
    const task = findTask(id);

    if (!task || !canEditPlannerTask(task)) {
      return false;
    }

    return runMutation(
      () =>
        updateTask({
          id,

          data: {
            description: description?.trim() || null,
          },
        }).unwrap(),

      "Workout updated",
      "Failed to update workout",
    );
  };

  const duplicatePlannerTask = async (
    task: PlannerTask,
    date: string,
  ): Promise<boolean> => {
    const currentTask = findTask(task.id);

    if (!currentTask || !canDuplicatePlannerTask(currentTask)) {
      return false;
    }

    if (!hasDayCapacity(date)) {
      return false;
    }

    return runMutation(
      () =>
        duplicateTask({
          id: currentTask.id,

          data: {
            scheduledDate: date,
          },
        }).unwrap(),

      "Workout duplicated",
      "Failed to duplicate workout",
    );
  };

  const removeTask = async (id: string): Promise<boolean> => {
    const task = findTask(id);

    if (!task || !canRemovePlannerTask(task)) {
      return false;
    }

    return runMutation(
      () => deleteTask(id).unwrap(),

      "Workout removed",
      "Failed to remove workout",
    );
  };

  const changeStatus = async (
    id: string,
    status: PlannerEditableStatus,
  ): Promise<boolean> => {
    const task = findTask(id);

    if (!task) return false;

    const allowed =
      status === "SKIPPED"
        ? canSkipPlannerTask(task)
        : canRestorePlannerTask(task);

    if (!allowed) {
      return false;
    }

    return runMutation(
      () =>
        updateTask({
          id,
          data: { status },
        }).unwrap(),

      status === "SKIPPED" ? "Workout skipped" : "Workout restored",

      "Failed to update workout status",
    );
  };

  const copyWeek = async (data: CopyPlannerWeekPayload): Promise<boolean> => {
    if (data.sourceWeekStart === data.targetWeekStart) {
      message.warning("Select a different target week.");

      return false;
    }

    return runMutation(
      () => copyWeekMutation(data).unwrap(),

      "Week copied",
      "Failed to copy week",
    );
  };

  const handleDragStart = (event: DragStartEvent) => {
    if (isBusy) return;

    const data = event.active.data.current as PlannerDragData | undefined;

    setActiveDrag(data ?? null);
  };

  const handleDragCancel = () => {
    setActiveDrag(null);
  };

  const handleDragEnd = async (event: DragEndEvent) => {
    setActiveDrag(null);

    if (!event.over || isBusy) {
      return;
    }

    const source = event.active.data.current as PlannerDragData | undefined;

    const target = event.over.data.current as PlannerDropData | undefined;

    if (!source || !target) {
      return;
    }

    if (source.kind === "task" && source.task.id === target.taskId) {
      return;
    }

    const targetTasks = getDayTasks(target.date).filter(
      (task) => source.kind !== "task" || task.id !== source.task.id,
    );

    let sortOrder = targetTasks.length;

    if (target.taskId) {
      const targetIndex = targetTasks.findIndex(
        (task) => task.id === target.taskId,
      );

      if (targetIndex >= 0) {
        const activeRect = event.active.rect.current.translated;

        const overRect = event.over.rect;

        const isBelowTarget =
          activeRect !== null &&
          activeRect.top + activeRect.height / 2 >
            overRect.top + overRect.height / 2;

        sortOrder = targetIndex + (isBelowTarget ? 1 : 0);
      }
    }

    if (source.kind === "routine") {
      await scheduleRoutine(source.routine, target.date, sortOrder);

      return;
    }

    await movePlannerTask(source.task, target.date, sortOrder);
  };

  return {
    tasks,
    activeDrag,

    isBusy,
    isMutating,

    isLoading: query.isLoading || (query.isFetching && !query.currentData),

    isFetching: query.isFetching,
    isError: query.isError,

    refetch: query.refetch,

    getDayTasks,

    scheduleRoutine,
    scheduleRestDay,
    updateTaskDetails,
    executeBulk,
    movePlannerTask,
    editTask,
    duplicatePlannerTask,
    removeTask,
    changeStatus,
    copyWeek,

    handleDragStart,
    handleDragEnd,
    handleDragCancel,
  };
};

export type WorkoutPlannerController = ReturnType<typeof useWorkoutPlanner>;
