import { Dumbbell, ChevronRight } from "lucide-react";

import type { ExerciseListItem } from "../types/exercise.types";

interface ExerciseCardProps {
  exercise: ExerciseListItem;
  onClick: () => void;
}

export const ExerciseCard = ({
  exercise,
  onClick,
}: ExerciseCardProps) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex w-full items-center gap-4 rounded-xl border border-gray-200 p-4 text-left transition hover:border-blue-500 hover:bg-gray-50"
    >
      {/* Exercise thumbnail or fallback icon */}
      <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-gray-100">
        {exercise.thumbnailUrl ? (
          <img
            src={exercise.thumbnailUrl}
            alt={exercise.name}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        ) : (
          <Dumbbell size={26} className="text-gray-400" />
        )}
      </div>

      {/* Exercise name and primary muscle groups */}
      <div className="min-w-0 flex-1">
        <h3 className="truncate font-semibold">
          {exercise.name}
        </h3>

        <p className="mt-1 text-sm text-gray-500">
          {exercise.primaryMuscles
            .map(({ name }) => name)
            .join(", ")}
        </p>

        <p className="mt-1 text-xs text-gray-400">
          {exercise.equipment.length
            ? exercise.equipment.map(({ name }) => name).join(", ")
            : "ინვენტარის გარეშე"}
        </p>
      </div>

      {/* Details navigation indicator */}
      <ChevronRight
        size={20}
        className="shrink-0 text-gray-400"
      />
    </button>
  );
};