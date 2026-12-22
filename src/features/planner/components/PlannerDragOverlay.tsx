import { Typography, theme } from "antd";

import { Dumbbell, GripVertical } from "lucide-react";

import type { PlannerDragData } from "../types/planner.types";

interface PlannerDragOverlayProps {
  data: PlannerDragData;
}

export const PlannerDragOverlay = ({
  data,
}: PlannerDragOverlayProps) => {
  const { token } = theme.useToken();

  const title =
    data.kind === "routine"
      ? data.routine.name
      : data.task.title;

  return (
    <div
      className="flex w-52 items-center gap-3 rounded-xl border p-3 shadow-xl"
      style={{
        backgroundColor: token.colorBgContainer,
        borderColor: token.colorPrimary,
        cursor: "grabbing",
      }}
    >
      <GripVertical size={17} />

      <Dumbbell
        size={20}
        style={{ color: token.colorPrimary }}
      />

      <Typography.Text strong>
        {title}
      </Typography.Text>
    </div>
  );
};