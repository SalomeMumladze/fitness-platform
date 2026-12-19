import { Button, Card, Progress, Typography } from "antd";

import { Timer, X } from "lucide-react";

import type { useRestTimer } from "@/features/exercises/hooks/useRestTimer";

interface RestTimerPanelProps {
  timer: ReturnType<typeof useRestTimer>;
  exerciseName?: string;
  disabled?: boolean;
}

export const RestTimerPanel = ({
  timer,
  exerciseName,
  disabled,
}: RestTimerPanelProps) => {
  if (!timer.exerciseId) {
    return null;
  }

  return (
    <Card size="small" className="sticky bottom-4 z-20 shadow-lg">
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <div className="rounded-lg bg-blue-500/10 p-3 text-blue-500">
              <Timer size={22} />
            </div>

            <div className="min-w-0">
              <Typography.Text strong>
                {timer.isFinished ? "Rest complete" : "Rest timer"}
              </Typography.Text>

              <Typography.Text
                type="secondary"
                ellipsis
                className="block text-xs"
              >
                {exerciseName}
              </Typography.Text>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Typography.Text className="!text-2xl !font-semibold tabular-nums">
              {timer.formattedDuration}
            </Typography.Text>

            <Button
              type="text"
              icon={<X size={16} />}
              disabled={disabled}
              onClick={timer.stop}
              aria-label="Close rest timer"
            />
          </div>
        </div>

        <Progress
          percent={timer.progress}
          showInfo={false}
          status={timer.isFinished ? "success" : "normal"}
          className="!mb-0"
        />

        <div className="grid grid-cols-3 gap-2">
          <Button
            disabled={disabled || !timer.isRunning}
            onClick={() => timer.adjust(-15)}
          >
            −15s
          </Button>

          <Button disabled={disabled} onClick={timer.stop}>
            {timer.isFinished ? "Done" : "Skip"}
          </Button>

          <Button
            disabled={disabled || !timer.isRunning}
            onClick={() => timer.adjust(15)}
          >
            +15s
          </Button>
        </div>
      </div>
    </Card>
  );
};
