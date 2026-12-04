import { Empty } from "antd";

import { ExerciseCard } from "./ExerciseCard";
import type { Exercise } from "../types/exercise.types";

interface ExerciseGridProps {
  exercises: Exercise[];
  onExerciseClick: (id: string) => void;
  onFavorite: (id: string) => void;
}

export const ExerciseGrid = ({
  exercises,
  onExerciseClick,
  onFavorite,
}: ExerciseGridProps) => {
  if (!exercises.length) {
    return (
      <div className="py-20">
        <Empty description="No exercises found" />
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
      {exercises.map((exercise) => (
        <ExerciseCard
          key={exercise.id}
          exercise={exercise}
          onClick={onExerciseClick}
          onFavorite={onFavorite}
        />
      ))}
    </div>
  );
};
