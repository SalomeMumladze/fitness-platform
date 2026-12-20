import { Button, Progress, Typography, theme } from "antd";
import { Dumbbell, Play, Clock } from "lucide-react";
import dayjs from "dayjs";

import type { WorkoutSession } from "@/features/workouts/types/session.types";

interface ActiveWorkoutNotificationProps {
  session: WorkoutSession;
  onContinue: () => void;
}

export const ActiveWorkoutNotification = ({
  session,
  onContinue,
}: ActiveWorkoutNotificationProps) => {
  const { token } = theme.useToken();

  const totalSets = session.exercises.reduce(
    (total, exercise) => total + exercise.sets.length,
    0,
  );

  const completedSets = session.exercises.reduce(
    (total, exercise) =>
      total + exercise.sets.filter((set) => set.isCompleted).length,
    0,
  );

  const progress = totalSets
    ? Math.round((completedSets / totalSets) * 100)
    : 0;

  return (
    <div
      className="flex min-w-0 items-start gap-3 rounded-xl border p-3"
      style={{
        backgroundColor: token.colorSuccessBg,
        borderColor: token.colorSuccessBorder,
      }}
    >
      <div
        className="flex size-10 shrink-0 items-center justify-center rounded-lg"
        style={{
          backgroundColor: token.colorSuccessBgHover,
          color: token.colorSuccess,
        }}
      >
        <Dumbbell size={20} />
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <div className="flex items-center justify-between gap-2">
          <Typography.Text strong>Workout in progress</Typography.Text>

          <span
            className="size-2 shrink-0 rounded-full"
            style={{ backgroundColor: token.colorSuccess }}
          />
        </div>

        <Typography.Text type="secondary" className="!text-xs">
          Pick up where you left off.
        </Typography.Text>

        <Typography.Text strong className="break-words">
          {session.name}
        </Typography.Text>

        <div className="flex items-center justify-between gap-2">
          <Typography.Text type="secondary" className="!text-xs">
            {completedSets} of {totalSets} sets completed
          </Typography.Text>

          <Typography.Text className="!text-xs tabular-nums">
            {progress}%
          </Typography.Text>
        </div>

        <Progress
          percent={progress}
          showInfo={false}
          strokeColor={token.colorSuccess}
          size="small"
          className="!m-0"
        />

        <Button
          block
          color="green"
          variant="solid"
          icon={<Play size={15} />}
          onClick={onContinue}
        >
          Continue workout
        </Button>

        <div className="flex items-center gap-1.5">
          <Clock size={12} style={{ color: token.colorTextSecondary }} />

          <Typography.Text type="secondary" className="!text-xs">
            Started {dayjs(session.startedAt).format("MMM D, HH:mm")}
          </Typography.Text>
        </div>
      </div>
    </div>
  );
};
