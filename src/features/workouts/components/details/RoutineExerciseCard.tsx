import { Alert, Button, Card, Image, Tag, Typography, theme } from "antd";

import { Dumbbell, Info, NotebookPen, Timer } from "lucide-react";

import { RoutineSetTable } from "./RoutineSetTable";

import { formatWorkoutDuration } from "../../utils/formatWorkoutValue";

import type {
  ExerciseTrackingType,
  WorkoutExercise,
} from "../../types/workout.types";

interface RoutineExerciseCardProps {
  exercise: WorkoutExercise;
  index: number;
  onViewExercise: (id: string) => void;
}

const TRACKING_LABELS: Record<ExerciseTrackingType, string> = {
  WEIGHT_REPS: "Weight & Reps",
  REPS: "Reps Only",
  DURATION: "Time Only",
  DISTANCE_DURATION: "Distance & Time",
  WEIGHT_DURATION: "Weight & Time",
  WEIGHT_DISTANCE: "Weight & Distance",
  ASSISTED_WEIGHT_REPS: "Assisted Weight & Reps",
  WEIGHTED_BODYWEIGHT: "Weighted Bodyweight",
};

export const RoutineExerciseCard = ({
  exercise,
  index,
  onViewExercise,
}: RoutineExerciseCardProps) => {
  const { token } = theme.useToken();

  const { name, thumbnailUrl, isAvailable, isCustom } = exercise.exercise;

  const handleView = () => {
    if (!isAvailable) return;

    onViewExercise(exercise.exerciseId);
  };

  return (
    <Card>
      <div className="flex flex-col gap-5">
        <div className="flex flex-wrap items-center gap-4">
          <button
            type="button"
            disabled={!isAvailable}
            onClick={handleView}
            aria-label={`View ${name} details`}
            className="flex size-20 shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-xl disabled:cursor-default"
            style={{
              background: token.colorFillAlter,
              color: token.colorTextSecondary,
            }}
          >
            {thumbnailUrl ? (
              <Image
                src={thumbnailUrl}
                alt={name}
                preview={false}
                width={80}
                height={80}
                className="object-cover"
                placeholder={
                  <div className="flex size-20 items-center justify-center">
                    <Dumbbell size={28} />
                  </div>
                }
              />
            ) : (
              <Dumbbell size={28} />
            )}
          </button>

          <div className="flex min-w-0 flex-1 flex-col gap-1">
            <Typography.Text type="secondary" className="text-xs">
              Exercise {index + 1}
            </Typography.Text>

            <button
              type="button"
              onClick={handleView}
              disabled={!isAvailable}
              className="cursor-pointer text-left disabled:cursor-default"
            >
              <Typography.Title level={5} className="!mb-0">
                {name}
              </Typography.Title>
            </button>

            <div className="flex flex-wrap items-center gap-1">
              <Tag>{TRACKING_LABELS[exercise.trackingType]}</Tag>

              {isCustom && <Tag color="blue">Custom</Tag>}
            </div>
          </div>

          <Button
            icon={<Info size={16} />}
            onClick={handleView}
            disabled={!isAvailable}
          >
            View exercise
          </Button>
        </div>

        {!isAvailable && (
          <Alert
            type="warning"
            showIcon
            title="This exercise is no longer available."
          />
        )}

        <div
          className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm"
          style={{ color: token.colorTextSecondary }}
        >
          <div className="flex items-center gap-2">
            <Timer size={16} />

            <span>
              Rest:{" "}
              {exercise.restSeconds === 0
                ? "Off"
                : formatWorkoutDuration(exercise.restSeconds)}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <Dumbbell size={16} />

            <span>
              {exercise.sets.length}{" "}
              {exercise.sets.length === 1 ? "set" : "sets"}
            </span>
          </div>
        </div>

        <RoutineSetTable exercise={exercise} />

        {exercise.notes && (
          <div
            className="flex items-start gap-3 rounded-lg p-4"
            style={{
              background: token.colorFillAlter,
            }}
          >
            <NotebookPen
              size={18}
              className="mt-0.5 shrink-0"
              color={token.colorTextSecondary}
            />

            <div className="flex min-w-0 flex-col gap-1">
              <Typography.Text strong>Notes</Typography.Text>

              <Typography.Text
                type="secondary"
                className="whitespace-pre-wrap break-words"
              >
                {exercise.notes}
              </Typography.Text>
            </div>
          </div>
        )}
      </div>
    </Card>
  );
};
