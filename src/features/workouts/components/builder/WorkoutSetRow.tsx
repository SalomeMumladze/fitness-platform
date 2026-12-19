import { Button, Dropdown, InputNumber } from "antd";
import { Ellipsis, Copy, Trash2 } from "lucide-react";

import { WorkoutSetType } from "./WorkoutSetType";

import {
  WORKOUT_TRACKING_FIELDS,
  WORKOUT_TRACKING_FIELD_CONFIG,
} from "@/features/workouts/constants/workout-tracking.constants";

import type {
  ExerciseTrackingType,
  WorkoutSet,
  WorkoutSetValues,
  WorkoutTrackingField,
} from "@/features/workouts/types/workout.types";

interface WorkoutSetRowProps {
  set: WorkoutSet;
  index: number;
  trackingType: ExerciseTrackingType;
  canRemove: boolean;
  canDuplicate: boolean;
  onChange: (changes: Partial<WorkoutSetValues>) => void;
  onRemove: () => void;
  onDuplicate: () => void;
}

export function WorkoutSetRow({
  set,
  index,
  trackingType,
  canRemove,
  canDuplicate,
  onChange,
  onRemove,
  onDuplicate,
}: WorkoutSetRowProps) {
  const fields: readonly WorkoutTrackingField[] =
    WORKOUT_TRACKING_FIELDS[trackingType];

  return (
    <tr>
      <td className="p-2 text-center">{index + 1}</td>

      <td className="p-2">
        <WorkoutSetType
          value={set.type}
          onChange={(type) => onChange({ type })}
        />
      </td>

      {fields.map((field) => {
        const config = WORKOUT_TRACKING_FIELD_CONFIG[field];

        const factor =
          field === "distanceMeters"
            ? 1000
            : field === "durationSeconds"
              ? 60
              : 1;

        const value = set[field];

        return (
          <td key={field} className="min-w-24 p-2">
            <InputNumber<number>
              value={value === null ? null : value / factor}
              min={config.min / factor}
              max={config.max / factor}
              precision={factor === 1 ? config.precision : 3}
              step={
                field === "distanceMeters"
                  ? 0.1
                  : field === "durationSeconds"
                    ? 1
                    : config.step
              }
              controls={false}
              formatter={(value, { userTyping, input }) =>
                userTyping ? input : value == null ? "" : String(Number(value))
              }
              onChange={(value) =>
                onChange({
                  [field]:
                    value === null
                      ? null
                      : field === "durationSeconds"
                        ? Math.round(value * factor)
                        : Number((value * factor).toFixed(3)),
                })
              }
              aria-label={`Set ${index + 1} ${config.label}`}
              className="!w-full"
            />
          </td>
        );
      })}

      {fields.includes("reps") && (
        <td className="min-w-24 p-2">
          <InputNumber<number>
            value={set.maxReps}
            min={set.reps ?? 1}
            max={10000}
            precision={0}
            controls={false}
            placeholder="Optional"
            aria-label={`Set ${index + 1} maximum reps`}
            onChange={(maxReps) => onChange({ maxReps })}
            className="!w-full"
          />
        </td>
      )}

      <td className="p-2">
        <Dropdown
          trigger={["click"]}
          menu={{
            items: [
              {
                key: "duplicate",
                label: "Duplicate set",
                icon: <Copy size={14} />,
                disabled: !canDuplicate,
              },
              {
                key: "remove",
                label: "Remove set",
                icon: <Trash2 size={14} />,
                danger: true,
                disabled: !canRemove,
              },
            ],
            onClick: ({ key }) => {
              if (key === "duplicate") onDuplicate();
              if (key === "remove") onRemove();
            },
          }}
        >
          <Button
            type="text"
            aria-label="Set actions"
            icon={<Ellipsis size={18} />}
          />
        </Dropdown>
      </td>
    </tr>
  );
}
