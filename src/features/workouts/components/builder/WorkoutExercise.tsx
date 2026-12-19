import type { ReactNode } from "react";
import { Alert, Card, Input, InputNumber } from "antd";

import { WorkoutExerciseHeader } from "./WorkoutExerciseHeader";
import { WorkoutSetTable } from "./WorkoutSetTable";
import { TrackingTypeSelect } from "./TrackingTypeSelect";

import type { WorkoutExercise as Exercise } from "@/features/workouts/types/workout.types";

import type { WorkoutBuilderState } from "@/features/workouts/hooks/useWorkoutBuilder";

interface WorkoutExerciseProps {
  exercise: Exercise;
  index: number;
  total: number;
  builder: WorkoutBuilderState;
  dragHandle?: ReactNode;
  collapsed?: boolean;
}

export function WorkoutExercise({
  exercise,
  index,
  total,
  builder,
  dragHandle,
  collapsed = false,
}: WorkoutExerciseProps) {
  const { id } = exercise;

  return (
    <Card styles={{ body: { padding: 20 } }}>
      <WorkoutExerciseHeader
        name={exercise.exercise.name}
        index={index}
        dragHandle={dragHandle}
        canMoveUp={index > 0}
        canMoveDown={index < total - 1}
        onMoveUp={() => builder.moveExercise(exercise.id, -1)}
        onMoveDown={() => builder.moveExercise(exercise.id, 1)}
        onRemove={() => builder.removeExercise(exercise.id)}
      />
      {!collapsed && (
        <div className="mt-4 flex flex-col gap-4">
          {!exercise.exercise.isAvailable && (
            <Alert
              type="warning"
              showIcon
              message="This exercise is no longer available."
            />
          )}

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <label className="flex flex-col gap-2">
              <span className="text-sm font-medium">Measure by</span>

              <TrackingTypeSelect
                value={exercise.trackingType}
                onChange={(value) => builder.setTrackingType(id, value)}
              />
            </label>

            <label className="flex flex-col gap-2">
              <span className="text-sm font-medium">Rest time (seconds)</span>

              <InputNumber<number>
                min={0}
                max={3600}
                precision={0}
                step={15}
                value={exercise.restSeconds}
                onChange={(value) => builder.setRestSeconds(id, value ?? 0)}
                className="!w-full"
              />
            </label>
          </div>

          <WorkoutSetTable
            exercise={exercise}
            onAddSet={() => builder.addSet(id)}
            onUpdateSet={(setId, changes) =>
              builder.updateSet(id, setId, changes)
            }
            onRemoveSet={(setId) => builder.removeSet(id, setId)}
            onDuplicateSet={(setId) => builder.duplicateSet(id, setId)}
          />

          <Input.TextArea
            autoSize={{ minRows: 1, maxRows: 4 }}
            maxLength={1000}
            placeholder="Exercise notes..."
            value={exercise.notes ?? ""}
            onChange={(event) => builder.setNotes(id, event.target.value)}
          />
        </div>
      )}
    </Card>
  );
}
