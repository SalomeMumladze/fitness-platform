import type { ReactNode } from "react";
import { App, Card, Input } from "antd";

import { SessionExerciseHeader } from "./SessionExerciseHeader";
import { SessionSetTable } from "./SessionSetTable";

import type { SessionExercise } from "@/features/workouts/types/session.types";
import type { useWorkoutController } from "@/features/exercises/hooks/useWorkoutController";

interface SessionExerciseCardProps {
  exercise: SessionExercise;
  controller: ReturnType<typeof useWorkoutController>;
  disabled?: boolean;
  dragHandle?: ReactNode;
}

export const SessionExerciseCard = ({
  exercise,
  controller,
  disabled,
  dragHandle,
}: SessionExerciseCardProps) => {
  const { modal } = App.useApp();

  const id = exercise.id;

  const handleRemove = () => {
    modal.confirm({
      title: "Remove exercise?",
      content: `All sets for ${exercise.exerciseName} will be removed from this workout.`,
      okText: "Remove",
      okButtonProps: { danger: true },
      onOk: () => {
        controller.removeExercise(id);

        if (controller.restTimer.exerciseId === id) {
          controller.restTimer.stop();
        }
      },
    });
  };

  return (
    <Card>
      <div className="space-y-4">
        <SessionExerciseHeader
          exercise={exercise}
          disabled={disabled}
          dragHandle={dragHandle}
          onRestChange={(seconds) => controller.setRestSeconds(id, seconds)}
          onRemove={handleRemove}
        />

        <Input.TextArea
          value={exercise.notes ?? ""}
          placeholder="Add exercise notes..."
          variant="filled"
          autoSize={{ minRows: 1, maxRows: 4 }}
          maxLength={1000}
          disabled={disabled}
          onChange={(event) =>
            controller.setExerciseNotes(id, event.target.value)
          }
        />

        <SessionSetTable
          exercise={exercise}
          disabled={disabled}
          onAddSet={() => controller.addSet(id)}
          onRemoveSet={(setId) => controller.removeSet(id, setId)}
          onDuplicateSet={(setId) => controller.duplicateSet(id, setId)}
          onCompleteSet={(setId) => controller.completeSet(id, setId)}
          onSetChange={(setId, values) =>
            controller.updateSetValues(id, setId, values)
          }
          onSetTypeChange={(setId, type) =>
            controller.setSetType(id, setId, type)
          }
        />
      </div>
    </Card>
  );
};
