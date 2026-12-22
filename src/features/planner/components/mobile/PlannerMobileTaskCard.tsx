import { Button, Card, Dropdown, Tag, Typography, theme } from "antd";

import type { MenuProps } from "antd";

import {
  CalendarDays,
  Copy,
  Dumbbell,
  ExternalLink,
  MoreHorizontal,
  Pencil,
  Repeat,
  RotateCcw,
  SkipForward,
  Trash2,
} from "lucide-react";

import type {
  PlannerTask,
  PlannerTaskAction,
  PlannerEditableStatus,
} from "../../types/planner.types";

import type { PlannerWorkoutActionsController } from "../../hooks/usePlannerWorkoutActions";

import {
  PLANNER_STATUS_COLORS,
  PLANNER_STATUS_LABELS,
} from "../../constants/planner.constants";

import {
  canMovePlannerTask,
  canEditPlannerTask,
  canRemovePlannerTask,
  canSkipPlannerTask,
  canRestorePlannerTask,
  canDuplicatePlannerTask,
} from "../../utils/planner-permissions.utils";

import { PlannerWorkoutAction } from "../tasks/PlannerWorkoutAction";

interface PlannerMobileTaskCardProps {
  task: PlannerTask;
  disabled?: boolean;

  workoutActions: PlannerWorkoutActionsController;

  onRemove: (id: string) => void;

  onStatusChange: (id: string, status: PlannerEditableStatus) => void;

  onViewRoutine: (id: string) => void;

  onAction: (action: PlannerTaskAction, task: PlannerTask) => void;
}

export const PlannerMobileTaskCard = ({
  task,
  disabled,
  workoutActions,
  onRemove,
  onStatusChange,
  onViewRoutine,
  onAction,
}: PlannerMobileTaskCardProps) => {
  const { token } = theme.useToken();

  const isDisabled = Boolean(disabled) || workoutActions.isStarting;

  const statusColor = {
    PENDING: token.colorPrimary,
    IN_PROGRESS: token.colorInfo,
    COMPLETED: token.colorSuccess,
    SKIPPED: token.colorTextTertiary,
  }[task.status];

  const statusBackground = {
    PENDING: token.colorPrimaryBg,
    IN_PROGRESS: token.colorInfoBg,
    COMPLETED: token.colorSuccessBg,
    SKIPPED: token.colorFillSecondary,
  }[task.status];

  const items: MenuProps["items"] = [
    {
      key: "view",
      label: "View routine",
      icon: <ExternalLink size={16} />,
      disabled: !task.routine?.isAvailable,
    },
    {
      type: "divider",
    },
    {
      key: "edit",
      label: "Edit workout",
      icon: <Pencil size={16} />,
      disabled: !canEditPlannerTask(task),
    },
    {
      key: "move",
      label: "Move workout",
      icon: <CalendarDays size={16} />,
      disabled: !canMovePlannerTask(task),
    },
    {
      key: "duplicate",
      label: "Duplicate workout",
      icon: <Copy size={16} />,
      disabled: !canDuplicatePlannerTask(task),
    },
    {
      type: "divider",
    },
    {
      key: "skip",
      label: "Skip workout",
      icon: <SkipForward size={16} />,
      disabled: !canSkipPlannerTask(task),
    },
    {
      key: "restore",
      label: "Restore workout",
      icon: <RotateCcw size={16} />,
      disabled: !canRestorePlannerTask(task),
    },
    {
      type: "divider",
    },
    {
      key: "remove",
      label: task.isRecurring ? "Remove this occurrence" : "Remove workout",
      icon: <Trash2 size={16} />,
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
    <Card
      className="min-w-0 !rounded-2xl"
      styles={{ body: { padding: 16 } }}
      style={{
        opacity: task.status === "SKIPPED" ? 0.75 : 1,
      }}
    >
      <div className="space-y-4">
        <div className="flex items-start gap-3">
          <div
            className="
              flex size-12 shrink-0 items-center
              justify-center rounded-xl
            "
            style={{
              backgroundColor: statusBackground,
              color: statusColor,
            }}
          >
            <Dumbbell size={23} strokeWidth={1.8} />
          </div>

          <div className="min-w-0 flex-1">
            <Typography.Text strong className="block break-words !text-base">
              {task.routine?.name ?? task.title}
            </Typography.Text>

            {task.routine && (
              <Typography.Text type="secondary" className="block !text-xs">
                {task.routine.exerciseCount} exercises
                {" · "}
                {task.routine.setCount} sets
              </Typography.Text>
            )}

            {!task.routine?.isAvailable && (
              <Typography.Text type="warning" className="block !text-xs">
                Routine unavailable
              </Typography.Text>
            )}
          </div>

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
              disabled={isDisabled}
              icon={<MoreHorizontal size={20} />}
              aria-label="Workout actions"
            />
          </Dropdown>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Tag color={PLANNER_STATUS_COLORS[task.status]} className="!m-0">
            {PLANNER_STATUS_LABELS[task.status]}
          </Tag>

          {task.isRecurring && (
            <div
              className="flex items-center gap-1 text-xs"
              style={{ color: token.colorTextSecondary }}
            >
              <Repeat size={13} />
              Recurring
            </div>
          )}
        </div>

        {task.description && (
          <Typography.Paragraph
            type="secondary"
            className="!m-0 !text-sm"
            ellipsis={{ rows: 2, expandable: true }}
          >
            {task.description}
          </Typography.Paragraph>
        )}

        <PlannerWorkoutAction
          task={task}
          actions={workoutActions}
          disabled={isDisabled}
          onRestore={(id) => onStatusChange(id, "PENDING")}
        />
      </div>
    </Card>
  );
};
