import { Button, Dropdown, Tag, Tooltip, theme } from "antd";

import type { MenuProps } from "antd";

import {
  GripVertical,
  MoreHorizontal,
  Trash2,
  RotateCcw,
  SkipForward,
  ExternalLink,
  Repeat,
  Pencil,
  CalendarDays,
  Copy,
} from "lucide-react";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

import {
  PLANNER_DND_IDS,
  PLANNER_STATUS_COLORS,
  PLANNER_STATUS_LABELS,
} from "../../constants/planner.constants";

import type {
  PlannerTask,
  PlannerEditableStatus,
  PlannerDragData,
  PlannerDropData,
  PlannerTaskAction,
} from "../../types/planner.types";

import type { PlannerWorkoutActionsController } from "../../hooks/usePlannerWorkoutActions";

import {
  canMovePlannerTask,
  canEditPlannerTask,
  canRemovePlannerTask,
  canSkipPlannerTask,
  canRestorePlannerTask,
  canDuplicatePlannerTask,
} from "../../utils/planner-permissions.utils";

import { WorkoutTaskContent } from "./WorkoutTaskContent";
import { PlannerWorkoutAction } from "./PlannerWorkoutAction";

interface PlannerTaskCardProps {
  task: PlannerTask;
  disabled?: boolean;

  workoutActions: PlannerWorkoutActionsController;

  onRemove: (id: string) => void;

  onStatusChange: (id: string, status: PlannerEditableStatus) => void;

  onViewRoutine: (id: string) => void;

  onAction: (action: PlannerTaskAction, task: PlannerTask) => void;
}

export const PlannerTaskCard = ({
  task,
  disabled,
  workoutActions,
  onRemove,
  onStatusChange,
  onViewRoutine,
  onAction,
}: PlannerTaskCardProps) => {
  const { token } = theme.useToken();

  const isDisabled = Boolean(disabled) || workoutActions.isStarting;

  const canDrag = !isDisabled && canMovePlannerTask(task);

  const {
    attributes,
    listeners,
    setNodeRef,
    setActivatorNodeRef,
    transform,
    transition,
    isDragging,
    isOver,
  } = useSortable({
    id: PLANNER_DND_IDS.task(task.id),

    disabled: {
      draggable: !canDrag,
      droppable: isDisabled,
    },

    data: {
      kind: "task",
      task,
      date: task.scheduledDate,
      taskId: task.id,
    } satisfies PlannerDragData & PlannerDropData,
  });

  const statusColor = {
    PENDING: token.colorPrimary,
    IN_PROGRESS: token.colorInfo,
    COMPLETED: token.colorSuccess,
    SKIPPED: token.colorTextQuaternary,
  }[task.status];

  const items: MenuProps["items"] = [
    {
      key: "view",
      label: "View routine",
      icon: <ExternalLink size={15} />,
      disabled: !task.routine?.isAvailable,
    },
    {
      type: "divider",
    },
    {
      key: "edit",
      label: "Edit workout",
      icon: <Pencil size={15} />,
      disabled: !canEditPlannerTask(task),
    },
    {
      key: "move",
      label: "Move workout",
      icon: <CalendarDays size={15} />,
      disabled: !canMovePlannerTask(task),
    },
    {
      key: "duplicate",
      label: "Duplicate workout",
      icon: <Copy size={15} />,
      disabled: !canDuplicatePlannerTask(task),
    },
    {
      type: "divider",
    },
    {
      key: "skip",
      label: "Skip workout",
      icon: <SkipForward size={15} />,
      disabled: !canSkipPlannerTask(task),
    },
    {
      key: "restore",
      label: "Restore workout",
      icon: <RotateCcw size={15} />,
      disabled: !canRestorePlannerTask(task),
    },
    {
      type: "divider",
    },
    {
      key: "remove",

      label: task.isRecurring ? "Remove this occurrence" : "Remove workout",

      icon: <Trash2 size={15} />,

      danger: true,

      disabled: !canRemovePlannerTask(task),
    },
  ];

  const handleMenuClick: MenuProps["onClick"] = ({ key }) => {
    if (isDisabled) return;

    switch (key) {
      case "view":
        if (task.routineId && task.routine?.isAvailable) {
          onViewRoutine(task.routineId);
        }

        break;

      case "edit":
        if (canEditPlannerTask(task)) {
          onAction("edit", task);
        }

        break;

      case "move":
        if (canMovePlannerTask(task)) {
          onAction("move", task);
        }

        break;

      case "duplicate":
        if (canDuplicatePlannerTask(task)) {
          onAction("duplicate", task);
        }

        break;

      case "skip":
        if (canSkipPlannerTask(task)) {
          onStatusChange(task.id, "SKIPPED");
        }

        break;

      case "restore":
        if (canRestorePlannerTask(task)) {
          onStatusChange(task.id, "PENDING");
        }

        break;

      case "remove":
        if (canRemovePlannerTask(task)) {
          onRemove(task.id);
        }

        break;
    }
  };

  return (
    <div
      ref={setNodeRef}
      className="min-w-0 space-y-3 rounded-xl border p-3"
      style={{
        transform: CSS.Transform.toString(transform),

        transition,

        opacity: isDragging ? 0.35 : task.status === "SKIPPED" ? 0.7 : 1,

        backgroundColor: token.colorBgContainer,

        borderColor: isOver ? token.colorPrimary : token.colorBorderSecondary,

        borderLeft: `3px solid ${statusColor}`,
      }}
    >
      <div className="flex items-center justify-between gap-1">
        <Button
          ref={setActivatorNodeRef}
          type="text"
          size="small"
          disabled={!canDrag}
          icon={<GripVertical size={16} />}
          className="!cursor-grab touch-none active:!cursor-grabbing"
          aria-label={`Move ${task.title}`}
          {...attributes}
          {...listeners}
        />

        <div className="flex items-center gap-1">
          {task.isRecurring && (
            <Tooltip title="Recurring workout">
              <Repeat
                size={15}
                style={{
                  color: token.colorTextSecondary,
                }}
              />
            </Tooltip>
          )}

          <Dropdown
            trigger={["click"]}
            disabled={isDisabled}
            menu={{
              items,
              onClick: handleMenuClick,
            }}
          >
            <Button
              type="text"
              size="small"
              icon={<MoreHorizontal size={17} />}
              aria-label="Workout actions"
            />
          </Dropdown>
        </div>
      </div>

      <WorkoutTaskContent task={task} />

      <Tag
        color={PLANNER_STATUS_COLORS[task.status]}
        className="!m-0 whitespace-normal"
      >
        {PLANNER_STATUS_LABELS[task.status]}
      </Tag>

      <PlannerWorkoutAction
        task={task}
        actions={workoutActions}
        disabled={disabled}
        onRestore={(id) => onStatusChange(id, "PENDING")}
      />
    </div>
  );
};
