import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Button, theme } from "antd";
import { GripVertical } from "lucide-react";

import { WorkoutExercise } from "./WorkoutExercise";

import type { WorkoutExercise as Exercise } from "@/features/workouts/types/workout.types";
import type { WorkoutBuilderState } from "@/features/workouts/hooks/useWorkoutBuilder";

interface SortableWorkoutExerciseProps {
  exercise: Exercise;
  index: number;
  total: number;
  builder: WorkoutBuilderState;
  disabled?: boolean;
  collapsed?: boolean;
}

export function SortableWorkoutExercise({
  exercise,
  index,
  total,
  builder,
  disabled,
  collapsed = false,
}: SortableWorkoutExerciseProps) {
  const { token } = theme.useToken();

  const {
    attributes,
    listeners,
    setNodeRef,
    setActivatorNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: exercise.id,
    disabled,
  });

  return (
    <div
      ref={setNodeRef}
      style={{
        transform: CSS.Transform.toString(transform),
        transition,
        position: "relative",
        zIndex: isDragging ? 10 : undefined,
        opacity: isDragging ? 0.9 : 1,
        boxShadow: isDragging ? token.boxShadowSecondary : undefined,
        borderRadius: token.borderRadiusLG,
      }}
    >
      <WorkoutExercise
        exercise={exercise}
        index={index}
        total={total}
        builder={builder}
        collapsed={collapsed}
        dragHandle={
          <Button
            ref={setActivatorNodeRef}
            type="text"
            disabled={disabled}
            icon={<GripVertical size={20} />}
            {...attributes}
            {...listeners}
            aria-label={`Reorder ${exercise.exercise.name}`}
            className="!cursor-grab !touch-none active:!cursor-grabbing"
          />
        }
      />
    </div>
  );
}
