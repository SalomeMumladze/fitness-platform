import { createPortal } from "react-dom";

import { Button, Card, Progress, Tooltip, Typography } from "antd";

import {
  Timer,
  X,
  CheckCircle2,
  GripHorizontal,
  RotateCcw,
} from "lucide-react";

import { useDraggablePosition } from "@/features/workouts/hooks/useDraggablePosition";

import type { useRestTimer } from "@/features/workouts/hooks/useRestTimer";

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
  const { containerRef, position, isDragging, resetPosition, dragHandleProps } =
    useDraggablePosition();

  if (!timer.exerciseId) return null;

  return createPortal(
    <div
      ref={containerRef}
      style={
        position
          ? {
              left: position.x,
              top: position.y,
            }
          : {
              right: 16,
              bottom: 16,
            }
      }
      className={`fixed z-[900] w-72 max-w-[calc(100vw-2rem)] ${
        isDragging ? "select-none" : ""
      }`}
    >
      <Card size="small" className="!rounded-2xl shadow-xl">
        <div className="space-y-3">
          <div className="flex items-center gap-1">
            <div
              {...dragHandleProps}
              className={`flex min-w-0 flex-1 touch-none items-center gap-2 rounded-lg px-1 py-2 ${
                isDragging ? "cursor-grabbing" : "cursor-grab"
              }`}
              title="Drag to move timer"
            >
              <GripHorizontal size={20} className="shrink-0 text-slate-400" />

              <Typography.Text strong>
                {timer.isFinished ? "Rest complete" : "Rest timer"}
              </Typography.Text>
            </div>

            <Tooltip title="Reset position">
              <Button
                type="text"
                size="small"
                icon={<RotateCcw size={15} />}
                onClick={resetPosition}
                aria-label="Reset timer position"
              />
            </Tooltip>

            <Tooltip title="Close timer">
              <Button
                type="text"
                size="small"
                icon={<X size={16} />}
                disabled={disabled}
                onClick={timer.stop}
                aria-label="Close rest timer"
              />
            </Tooltip>
          </div>

          <div className="flex flex-col items-center gap-2">
            <div
              className={`flex size-10 items-center justify-center rounded-xl ${
                timer.isFinished
                  ? "bg-green-500/10 text-green-500"
                  : "bg-blue-500/10 text-blue-500"
              }`}
            >
              {timer.isFinished ? (
                <CheckCircle2 size={22} />
              ) : (
                <Timer size={22} />
              )}
            </div>

            <Typography.Text
              type="secondary"
              ellipsis
              className="max-w-full !text-xs"
            >
              {exerciseName}
            </Typography.Text>

            <Typography.Text
              className={`!text-4xl !font-semibold tabular-nums ${
                timer.isFinished ? "!text-green-500" : ""
              }`}
            >
              {timer.formattedDuration}
            </Typography.Text>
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

            <Button type="primary" disabled={disabled} onClick={timer.stop}>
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
    </div>,
    document.body,
  );
};
