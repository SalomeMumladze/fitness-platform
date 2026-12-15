import { Empty } from "antd";

import { ExerciseCard } from "./ExerciseCard";

import type { ExerciseListItem, ExerciseView } from "@/features/exercises/types/exercise.types";

interface ExerciseListProps {
  exercises: ExerciseListItem[];
  view: ExerciseView;
  onExerciseClick: (id: string) => void;
}

export const ExerciseList = ({
  exercises,
  view,
  onExerciseClick,
}: ExerciseListProps) => {
  if (!exercises.length) {
    return (
      <div className="py-12">
        <Empty description="No exercises found." />
      </div>
    );
  }

  return (
    <div
      className={
        view === "grid"
          ? "grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-5"
          : "grid grid-cols-1 gap-3"
      }
    >
      {exercises.map((exercise) => (
        <ExerciseCard
          key={exercise.id}
          exercise={exercise}
          view={view}
          onClick={() => onExerciseClick(exercise.id)}
        />
      ))}
    </div>
  );
};
