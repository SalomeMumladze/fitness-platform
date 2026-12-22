import { Typography, theme } from "antd";
import { Dumbbell } from "lucide-react";
import type { PlannerTask } from "@/features/planner/types/planner.types";

interface WorkoutTaskContentProps {
  task: PlannerTask;
}

export const WorkoutTaskContent = ({ task }: WorkoutTaskContentProps) => {
  const { token } = theme.useToken();

  return (
    <div className="min-w-0 space-y-2">
      <div
        className="flex items-center gap-1.5"
        style={{ color: token.colorPrimary }}
      >
        <Dumbbell size={14} />

        <span className="text-xs font-medium">Workout</span>
      </div>

      <Typography.Text strong className="block break-words">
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

      {task.description && (
        <Typography.Paragraph
          type="secondary"
          className="!m-0 !text-xs"
          ellipsis={{ rows: 2 }}
        >
          {task.description}
        </Typography.Paragraph>
      )}
    </div>
  );
};
