import { Card, Typography, theme } from "antd";

import { ChevronRight, Clock, Dumbbell, Layers, Weight } from "lucide-react";

import dayjs from "dayjs";

import { formatHistoryDuration } from "@/features/workouts/utils/formatHistoryDuration";

import type { SessionHistoryItem } from "@/features/workouts/types/session.types";

interface WorkoutHistoryCardProps {
  workout: SessionHistoryItem;
  onView: (id: string) => void;
}

const MAX_VISIBLE_EXERCISES = 3;

const numberFormatter = new Intl.NumberFormat("en-US", {
  maximumFractionDigits: 2,
});

export const WorkoutHistoryCard = ({
  workout,
  onView,
}: WorkoutHistoryCardProps) => {
  const { token } = theme.useToken();

  const completedExercises = workout.exercises.filter(
    (exercise) => exercise.completedSetCount > 0,
  );

  const visibleExercises = completedExercises.slice(0, MAX_VISIBLE_EXERCISES);

  const remainingExercises =
    completedExercises.length - visibleExercises.length;

  const stats = [
    {
      label: "Duration",
      value: formatHistoryDuration(workout.durationSeconds),
      icon: Clock,
    },
    {
      label: "Sets",
      value: workout.completedSetCount.toString(),
      icon: Layers,
    },
    {
      label: "Volume",
      value: `${numberFormatter.format(workout.totalVolume ?? 0)} kg`,
      icon: Weight,
    },
  ];

  return (
    <Card
      hoverable
      className="min-w-0 !rounded-xl"
      styles={{ body: { padding: 16 } }}
    >
      <div className="min-w-0 space-y-4">
        <button
          type="button"
          onClick={() => onView(workout.id)}
          className="flex w-full min-w-0 cursor-pointer items-center gap-3 text-left"
        >
          <div
            className="flex size-11 shrink-0 items-center justify-center rounded-xl"
            style={{
              backgroundColor: token.colorFillAlter,
              color: token.colorTextSecondary,
            }}
          >
            <Dumbbell size={22} />
          </div>

          <div className="min-w-0 flex-1">
            <Typography.Text strong className="block break-words !text-base">
              {workout.name}
            </Typography.Text>

            <Typography.Text type="secondary" className="!text-xs">
              {dayjs(workout.completedAt ?? workout.startedAt).format(
                "ddd, MMM D, YYYY · HH:mm",
              )}
            </Typography.Text>
          </div>

          <ChevronRight
            size={18}
            className="shrink-0"
            style={{ color: token.colorTextTertiary }}
          />
        </button>

        <div className="grid grid-cols-3 gap-2">
          {stats.map(({ label, value, icon: Icon }) => (
            <div
              key={label}
              className="min-w-0 space-y-1 rounded-lg p-2 sm:p-3"
              style={{
                backgroundColor: token.colorFillQuaternary,
              }}
            >
              <div
                className="flex items-center gap-1.5 text-xs"
                style={{ color: token.colorTextSecondary }}
              >
                <Icon size={13} className="shrink-0" />
                <span>{label}</span>
              </div>

              <div className="break-words text-sm font-semibold tabular-nums">
                {value}
              </div>
            </div>
          ))}
        </div>

        <div
          className="space-y-2 border-t pt-3"
          style={{ borderColor: token.colorBorderSecondary }}
        >
          {visibleExercises.length > 0 ? (
            <>
              <div
                className="flex items-center justify-between text-xs"
                style={{ color: token.colorTextSecondary }}
              >
                <span>Exercise</span>
                <span>Sets</span>
              </div>

              {visibleExercises.map((exercise) => (
                <div
                  key={exercise.id}
                  className="flex min-w-0 items-center justify-between gap-3 text-sm"
                >
                  <span className="min-w-0 break-words">
                    {exercise.name}
                  </span>

                  <span className="shrink-0 font-medium tabular-nums">
                    {exercise.completedSetCount}
                  </span>
                </div>
              ))}

              {remainingExercises > 0 && (
                <Typography.Text type="secondary" className="!text-xs">
                  + {remainingExercises} more{" "}
                  {remainingExercises === 1 ? "exercise" : "exercises"}
                </Typography.Text>
              )}
            </>
          ) : (
            <Typography.Text type="secondary" className="!text-sm">
              No completed sets
            </Typography.Text>
          )}
        </div>
      </div>
    </Card>
  );
};
