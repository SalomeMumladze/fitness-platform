import type { ReactNode } from "react";

import {
  DndContext,
  PointerSensor,
  KeyboardSensor,
  closestCenter,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";

import {
  SortableContext,
  useSortable,
  arrayMove,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";

import { CSS } from "@dnd-kit/utilities";

import { Button, Empty } from "antd";
import { GripVertical } from "lucide-react";

import { SessionExerciseCard } from "./SessionExerciseCard";

import type { useWorkoutController } from "@/features/exercises/hooks/useWorkoutController";

interface SortableExerciseProps {
  id: string;
  disabled?: boolean;
  children: (dragHandle: ReactNode) => ReactNode;
}

const SortableExercise = ({
  id,
  disabled,
  children,
}: SortableExerciseProps) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    setActivatorNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id, disabled });

  const dragHandle = (
    <Button
      ref={setActivatorNodeRef}
      type="text"
      disabled={disabled}
      icon={<GripVertical size={20} />}
      className="shrink-0 touch-none !cursor-grab !text-slate-400 active:!cursor-grabbing"
      {...attributes}
      {...listeners}
      aria-label="Reorder exercise"
    />
  );

  return (
    <div
      ref={setNodeRef}
      style={{
        transform: CSS.Transform.toString(transform),
        transition,
        opacity: isDragging ? 0.65 : 1,
        zIndex: isDragging ? 10 : undefined,
      }}
      className="relative"
    >
      {children(dragHandle)}
    </div>
  );
};

interface SessionExerciseListProps {
  controller: ReturnType<typeof useWorkoutController>;
  disabled?: boolean;
}

export const SessionExerciseList = ({
  controller,
  disabled,
}: SessionExerciseListProps) => {
  const { exercises } = controller.session;

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 8 },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  const handleDragEnd = ({ active, over }: DragEndEvent) => {
    if (disabled || !over || active.id === over.id) {
      return;
    }

    const ids = exercises.map(({ id }) => id);

    const oldIndex = ids.indexOf(String(active.id));
    const newIndex = ids.indexOf(String(over.id));

    if (oldIndex < 0 || newIndex < 0) return;

    controller.reorderExercises(arrayMove(ids, oldIndex, newIndex));
  };

  if (!exercises.length) {
    return (
      <Empty
        image={Empty.PRESENTED_IMAGE_SIMPLE}
        description="Add exercises to start your workout"
      />
    );
  }

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={handleDragEnd}
    >
      <SortableContext
        items={exercises.map(({ id }) => id)}
        strategy={verticalListSortingStrategy}
      >
        <div className="space-y-4">
          {exercises.map((exercise) => (
            <SortableExercise
              key={exercise.id}
              id={exercise.id}
              disabled={disabled}
            >
              {(dragHandle) => (
                <SessionExerciseCard
                  exercise={exercise}
                  controller={controller}
                  disabled={disabled}
                  dragHandle={dragHandle}
                />
              )}
            </SortableExercise>
          ))}
        </div>
      </SortableContext>
    </DndContext>
  );
};
