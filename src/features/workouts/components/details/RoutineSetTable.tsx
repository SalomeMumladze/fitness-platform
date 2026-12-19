import { Tag, theme } from "antd";

import {
  WORKOUT_TRACKING_FIELDS,
  WORKOUT_TRACKING_FIELD_CONFIG,
} from "@/features/workouts/constants/workout-tracking.constants";

import { WORKOUT_SET_TYPES } from "@/features/workouts/constants/workout.constants";
import { formatWorkoutValue } from "@/features/workouts/utils/formatWorkoutValue";

import type {
  WorkoutExercise,
  WorkoutSetType,
} from "@/features/workouts/types/workout.types";

interface RoutineSetTableProps {
  exercise: WorkoutExercise;
}

const SET_TYPE_COLORS: Record<WorkoutSetType, string> = {
  NORMAL: "default",
  WARMUP: "gold",
  DROP: "blue",
  FAILURE: "red",
};

export const RoutineSetTable = ({ exercise }: RoutineSetTableProps) => {
  const { token } = theme.useToken();

  const fields = WORKOUT_TRACKING_FIELDS[exercise.trackingType];

  return (
    <div
      className="overflow-x-auto rounded-lg border"
      style={{ borderColor: token.colorBorderSecondary }}
    >
      <table className="w-full border-collapse text-sm">
        <thead
          style={{
            background: token.colorFillAlter,
            color: token.colorTextSecondary,
          }}
        >
          <tr>
            <th className="w-16 px-4 py-3 text-left font-medium">Set</th>

            <th className="px-4 py-3 text-left font-medium">Type</th>

            {fields.map((field) => (
              <th
                key={field}
                className="whitespace-nowrap px-4 py-3 text-right font-medium"
              >
                {WORKOUT_TRACKING_FIELD_CONFIG[field].label}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {exercise.sets.map((set, index) => (
            <tr
              key={set.id}
              className="border-t"
              style={{
                borderColor: token.colorBorderSecondary,
              }}
            >
              <td className="px-4 py-3 tabular-nums">{index + 1}</td>

              <td className="px-4 py-3">
                <Tag color={SET_TYPE_COLORS[set.type]}>
                  {WORKOUT_SET_TYPES[set.type].label}
                </Tag>
              </td>

              {fields.map((field) => (
                <td
                  key={field}
                  className="whitespace-nowrap px-4 py-3 text-right font-medium tabular-nums"
                >
                  {field === "reps" &&
                  set.reps !== null &&
                  set.maxReps !== null &&
                  set.maxReps > set.reps
                    ? `${set.reps}–${set.maxReps}`
                    : formatWorkoutValue(field, set[field])}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
