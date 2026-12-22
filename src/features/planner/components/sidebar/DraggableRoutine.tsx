import { Button, Typography, theme } from "antd";

import { Dumbbell, GripVertical } from "lucide-react";

import { useDraggable } from "@dnd-kit/core";

import { PLANNER_DND_IDS } from "../../constants/planner.constants";

import type {
  PlannerDragData,
  PlannerRoutineItem,
} from "../../types/planner.types";

interface DraggableRoutineProps {
  routine: PlannerRoutineItem;
  disabled?: boolean;
}

export const DraggableRoutine = ({
  routine,
  disabled,
}: DraggableRoutineProps) => {
  const { token } = theme.useToken();

  const { attributes, listeners, setNodeRef, setActivatorNodeRef, isDragging } =
    useDraggable({
      id: PLANNER_DND_IDS.routine(routine.id),
      disabled,

      data: {
        kind: "routine",
        routine,
      } satisfies PlannerDragData,
    });

  return (
    <div
      ref={setNodeRef}
      className="flex min-w-0 items-center gap-2 rounded-lg border p-3"
      style={{
        opacity: isDragging ? 0.4 : 1,
        borderColor: token.colorBorderSecondary,
        backgroundColor: token.colorBgContainer,
      }}
    >
      <Button
        ref={setActivatorNodeRef}
        type="text"
        size="small"
        disabled={disabled}
        icon={<GripVertical size={18} />}
        className="!cursor-grab touch-none active:!cursor-grabbing"
        aria-label={`Schedule ${routine.name}`}
        {...attributes}
        {...listeners}
      />

      <div
        className="flex size-9 shrink-0 items-center justify-center rounded-lg"
        style={{
          backgroundColor: token.colorPrimaryBg,
          color: token.colorPrimary,
        }}
      >
        <Dumbbell size={18} />
      </div>

      <div className="min-w-0 flex-1">
        <Typography.Text strong className="block break-words">
          {routine.name}
        </Typography.Text>

        <Typography.Text type="secondary" className="block !text-xs">
          {routine.exerciseCount} exercises
          {" · "}
          {routine.setCount} sets
        </Typography.Text>
      </div>
    </div>
  );
};
