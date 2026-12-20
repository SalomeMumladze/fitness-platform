import { Button, Typography } from "antd";
import { Play } from "lucide-react";

interface WorkoutHistoryHeaderProps {
  onStartWorkout: () => void;
}

export const WorkoutHistoryHeader = ({
  onStartWorkout,
}: WorkoutHistoryHeaderProps) => {
  return (
    <header className="flex flex-wrap items-center justify-between gap-4">
      <div className="min-w-0 space-y-1">
        <Typography.Title level={2} className="!m-0 !text-2xl sm:!text-3xl">
          Workout History
        </Typography.Title>

        <Typography.Text type="secondary">
          Review your workouts and track your progress.
        </Typography.Text>
      </div>

      <Button
        type="primary"
        icon={<Play size={16} />}
        onClick={onStartWorkout}
        className="!w-full sm:!w-auto"
      >
        Start workout
      </Button>
    </header>
  );
};
