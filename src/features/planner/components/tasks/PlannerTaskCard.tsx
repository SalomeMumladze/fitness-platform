import { Button, Dropdown, Tag, theme } from "antd";

import {
  GripVertical,
  MoreHorizontal,
  Trash2,
  Check,
  RotateCcw,
  SkipForward,
  ExternalLink,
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
  PlannerTaskStatus,
  PlannerDragData,
  PlannerDropData,
} from "../../types/planner.types";

import { WorkoutTaskContent } from "./WorkoutTaskContent";

interface PlannerTaskCardProps {
  task: PlannerTask;
  disabled?: boolean;
  onRemove: (id: string) => void;
  onStatusChange: (id: string, status: PlannerTaskStatus) => void;
  onViewRoutine: (id: string) => void;
}

export const PlannerTaskCard = ({
  task,
  disabled,
  onRemove,
  onStatusChange,
  onViewRoutine,
}: PlannerTaskCardProps) => {
  const { token } = theme.useToken();

  const canDrag = !disabled && task.status === "PENDING";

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
      droppable: Boolean(disabled),
    },

    data: {
      kind: "task",
      task,
      date: task.scheduledDate,
      taskId: task.id,
    } satisfies PlannerDragData & PlannerDropData,
  });

  return (
    <div
      ref={setNodeRef}
      className="min-w-0 space-y-2 rounded-lg border p-2.5"
      style={{
        transform: CSS.Transform.toString(transform),
        transition,

        opacity: isDragging ? 0.35 : 1,

        backgroundColor: token.colorBgContainer,

        borderColor: isOver ? token.colorPrimary : token.colorBorderSecondary,

        borderLeft: `3px solid ${
          task.status === "COMPLETED" ? token.colorSuccess : token.colorPrimary
        }`,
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

        <Dropdown
          trigger={["click"]}
          disabled={disabled}
          menu={{
            items: [
              {
                key: "view",
                label: "View routine",
                icon: <ExternalLink size={15} />,
                disabled: !task.routine?.isAvailable,
              },
              {
                key: "complete",
                label: "Mark completed",
                icon: <Check size={15} />,
                disabled: task.status === "COMPLETED",
              },
              {
                key: "skip",
                label: "Skip task",
                icon: <SkipForward size={15} />,
                disabled: task.status !== "PENDING",
              },
              {
                key: "reset",
                label: "Mark pending",
                icon: <RotateCcw size={15} />,
                disabled: task.status === "PENDING",
              },
              { type: "divider" },
              {
                key: "remove",
                label: "Remove",
                icon: <Trash2 size={15} />,
                danger: true,
              },
            ],

            onClick: ({ key }) => {
              switch (key) {
                case "view":
                  if (task.routineId) {
                    onViewRoutine(task.routineId);
                  }
                  break;

                case "complete":
                  onStatusChange(task.id, "COMPLETED");
                  break;

                case "skip":
                  onStatusChange(task.id, "SKIPPED");
                  break;

                case "reset":
                  onStatusChange(task.id, "PENDING");
                  break;

                case "remove":
                  onRemove(task.id);
                  break;
              }
            },
          }}
        >
          <Button
            type="text"
            size="small"
            icon={<MoreHorizontal size={16} />}
            aria-label="Task actions"
          />
        </Dropdown>
      </div>

      {task.type === "WORKOUT" && <WorkoutTaskContent task={task} />}

      <Tag
        color={PLANNER_STATUS_COLORS[task.status]}
        className="!m-0 whitespace-normal"
      >
        {PLANNER_STATUS_LABELS[task.status]}
      </Tag>
    </div>
  );
};
