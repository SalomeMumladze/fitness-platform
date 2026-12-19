import { Button, theme } from "antd";
import { Check, Plus } from "lucide-react";

import { SessionSetRow } from "./SessionSetRow";

import {
  SESSION_TRACKING_FIELDS,
  SESSION_FIELD_LABELS,
} from "@/features/workouts/constants/session-fields.constants";

import { MAX_SESSION_EXERCISE_SETS } from "@/features/workouts/constants/session.constants";

import type {
  SessionExercise,
  SessionSetValues,
} from "@/features/workouts/types/session.types";

import type { WorkoutSetType } from "@/features/workouts/types/workout.types";

interface SessionSetTableProps {
  exercise: SessionExercise;
  disabled?: boolean;

  onAddSet: () => void;
  onRemoveSet: (setId: string) => void;
  onDuplicateSet: (setId: string) => void;
  onCompleteSet: (setId: string) => void;

  onSetChange: (setId: string, values: Partial<SessionSetValues>) => void;

  onSetTypeChange: (setId: string, type: WorkoutSetType) => void;
}

export const SessionSetTable = ({
  exercise,
  disabled,
  onAddSet,
  onRemoveSet,
  onDuplicateSet,
  onCompleteSet,
  onSetChange,
  onSetTypeChange,
}: SessionSetTableProps) => {
  const { token } = theme.useToken();

  const fields = SESSION_TRACKING_FIELDS[exercise.trackingType];

  const canAddSet = exercise.sets.length < MAX_SESSION_EXERCISE_SETS;

  return (
    <div className="space-y-3">
      <div className="overflow-x-auto">
        <table className="w-full border-separate border-spacing-y-1 text-sm">
          <thead>
            <tr className="text-xs" style={{ color: token.colorTextSecondary }}>
              <th className="p-2 text-left font-medium">Set</th>

              <th className="p-2 text-left font-medium">Target</th>

              {fields.map((field) => (
                <th key={field} className="p-2 text-left font-medium">
                  {field === "weight" &&
                  exercise.trackingType === "ASSISTED_WEIGHT_REPS"
                    ? "Assist (kg)"
                    : SESSION_FIELD_LABELS[field]}
                </th>
              ))}

              <th className="p-2">
                <Check size={16} className="mx-auto" />
              </th>

              <th />
            </tr>
          </thead>

          <tbody>
            {exercise.sets.map((set, index) => (
              <SessionSetRow
                key={set.id}
                set={set}
                index={index}
                trackingType={exercise.trackingType}
                disabled={disabled}
                canRemove={exercise.sets.length > 1}
                canDuplicate={canAddSet}
                onChange={(values) => onSetChange(set.id, values)}
                onTypeChange={(type) => onSetTypeChange(set.id, type)}
                onComplete={() => onCompleteSet(set.id)}
                onDuplicate={() => onDuplicateSet(set.id)}
                onRemove={() => onRemoveSet(set.id)}
              />
            ))}
          </tbody>
        </table>
      </div>

      <Button
        block
        type="dashed"
        icon={<Plus size={16} />}
        disabled={disabled || !canAddSet}
        onClick={onAddSet}
      >
        Add set
      </Button>
    </div>
  );
};
