import { Button, Spin, Typography } from "antd";
import { CloudCheck, CloudOff, CloudUpload, AlertTriangle } from "lucide-react";

import type { WorkoutAutosaveStatus } from "@/features/exercises/hooks/useWorkoutAutosave";

interface WorkoutAutosaveIndicatorProps {
  status: WorkoutAutosaveStatus;
  onRetry: () => void;
}

export const WorkoutAutosaveIndicator = ({
  status,
  onRetry,
}: WorkoutAutosaveIndicatorProps) => {
  if (status === "conflict") {
    return (
      <div className="flex items-center gap-2 text-amber-500">
        <AlertTriangle size={14} />
        <span className="text-xs">Workout changed on another device</span>
      </div>
    );
  }

  if (status === "error") {
    return (
      <div className="flex items-center gap-2 text-red-500">
        <CloudOff size={14} />

        <span className="text-xs">Changes not saved</span>

        <Button type="link" size="small" onClick={onRetry}>
          Retry
        </Button>
      </div>
    );
  }

  if (status === "saving") {
    return (
      <div className="flex items-center gap-2">
        <Spin size="small" />

        <Typography.Text type="secondary" className="text-xs">
          Saving changes...
        </Typography.Text>
      </div>
    );
  }

  if (status === "pending") {
    return (
      <div className="flex items-center gap-2">
        <CloudUpload size={14} className="text-slate-400" />

        <Typography.Text type="secondary" className="text-xs">
          Unsaved changes
        </Typography.Text>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2">
      <CloudCheck size={14} className="text-green-500" />

      <Typography.Text type="secondary" className="text-xs">
        All changes saved
      </Typography.Text>
    </div>
  );
};
