import { Button, theme } from "antd";
import { Plus } from "lucide-react";

import { WorkoutSetRow } from "./WorkoutSetRow";

import { MAX_EXERCISE_SETS } from "../../constants/workout.constants";

import {
  WORKOUT_TRACKING_FIELDS,
  WORKOUT_TRACKING_FIELD_CONFIG,
} from "../../constants/workout-tracking.constants";

import type {
  WorkoutExercise,
  WorkoutSetValues,
  WorkoutTrackingField,
} from "../../types/workout.types";

interface WorkoutSetTableProps {
  exercise: WorkoutExercise;
  onAddSet: () => void;
  onUpdateSet: (setId: string, changes: Partial<WorkoutSetValues>) => void;
  onRemoveSet: (setId: string) => void;
  onDuplicateSet: (setId: string) => void;
}

export function WorkoutSetTable({
  exercise,
  onAddSet,
  onUpdateSet,
  onRemoveSet,
  onDuplicateSet,
}: WorkoutSetTableProps) {
  const { token } = theme.useToken();

  const fields: readonly WorkoutTrackingField[] =
    WORKOUT_TRACKING_FIELDS[exercise.trackingType];

  const canAdd = exercise.sets.length < MAX_EXERCISE_SETS;

  return (
    <div className="flex flex-col gap-3">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead
            style={{
              background: token.colorFillQuaternary,
              color: token.colorTextSecondary,
            }}
          >
            <tr>
              <th className="p-2 font-medium">Set</th>
              <th className="p-2 text-left font-medium">Type</th>

              {fields.map((field) => {
                const { label, unit } = WORKOUT_TRACKING_FIELD_CONFIG[field];

                return (
                  <th
                    key={field}
                    className="whitespace-nowrap p-2 text-left font-medium"
                  >
                    {label} {unit && `(${unit})`}
                  </th>
                );
              })}

              {fields.includes("reps") && (
                <th className="whitespace-nowrap p-2 text-left font-medium">
                  Max reps
                </th>
              )}

              <th aria-label="Actions" />
            </tr>
          </thead>

          <tbody>
            {exercise.sets.map((set, index) => (
              <WorkoutSetRow
                key={set.id}
                set={set}
                index={index}
                trackingType={exercise.trackingType}
                canRemove={exercise.sets.length > 1}
                canDuplicate={canAdd}
                onChange={(changes) => onUpdateSet(set.id, changes)}
                onRemove={() => onRemoveSet(set.id)}
                onDuplicate={() => onDuplicateSet(set.id)}
              />
            ))}
          </tbody>
        </table>
      </div>

      <Button
        block
        type="dashed"
        disabled={!canAdd}
        icon={<Plus size={16} />}
        onClick={onAddSet}
      >
        Add set
      </Button>
    </div>
  );
}
