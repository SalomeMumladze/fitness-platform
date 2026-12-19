import { useState } from "react";

import {
  DndContext,
  closestCenter,
  PointerSensor,
  KeyboardSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";

import {
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { MeasuringStrategy } from "@dnd-kit/core";
import { SortableWorkoutExercise } from "./SortableWorkoutExercise";

import type { WorkoutBuilderState } from "../../hooks/useWorkoutBuilder";

interface WorkoutExerciseListProps {
  builder: WorkoutBuilderState;
  disabled?: boolean;
}

export function WorkoutExerciseList({
  builder,
  disabled,
}: WorkoutExerciseListProps) {
  const [isReordering, setIsReordering] = useState(false);

  const { exercises } = builder.values;

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  const handleDragEnd = ({ active, over }: DragEndEvent) => {
    setIsReordering(false);

    if (disabled || !over || active.id === over.id) return;

    builder.reorderExercises(String(active.id), String(over.id));
  };

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragStart={() => setIsReordering(true)}
      onDragEnd={handleDragEnd}
      onDragCancel={() => setIsReordering(false)}
      measuring={{
        droppable: {
          strategy: MeasuringStrategy.Always,
        },
      }}
    >
      <SortableContext
        items={exercises.map(({ id }) => id)}
        strategy={verticalListSortingStrategy}
      >
        <div className="flex flex-col gap-4">
          {exercises.map((exercise, index) => (
            <SortableWorkoutExercise
              key={exercise.id}
              exercise={exercise}
              index={index}
              total={exercises.length}
              builder={builder}
              disabled={disabled}
              collapsed={isReordering}
            />
          ))}
        </div>
      </SortableContext>
    </DndContext>
  );
}
