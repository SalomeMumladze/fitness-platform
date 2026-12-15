import { ExerciseCardSkeleton } from "./ExerciseCardSkeleton";

import type { ExerciseView } from "@/features/exercises/types/exercise.types";

interface ExerciseListSkeletonProps {
  view: ExerciseView;
  count?: number;
}

export const ExerciseListSkeleton = ({
  view,
  count = 12,
}: ExerciseListSkeletonProps) => {
  return (
    <div
      role="status"
      aria-label="Loading exercises"
      aria-busy="true"
      className={
        view === "grid"
          ? "grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-5"
          : "grid grid-cols-1 gap-3"
      }
    >
      {Array.from({ length: count }, (_, index) => (
        <ExerciseCardSkeleton key={index} view={view} />
      ))}
    </div>
  );
};
