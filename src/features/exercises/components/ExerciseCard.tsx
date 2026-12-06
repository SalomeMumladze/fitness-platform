import { Dumbbell, ChevronRight } from "lucide-react";

import type { ExerciseListItem, ExerciseView } from "../types/exercise.types";

interface ExerciseCardProps {
  exercise: ExerciseListItem;
  view: ExerciseView;
  onClick: () => void;
}

export const ExerciseCard = ({
  exercise,
  view,
  onClick,
}: ExerciseCardProps) => {
  const isGrid = view === "grid";

  const muscles = exercise.primaryMuscles.map(({ name }) => name).join(", ");

  const equipment =
    exercise.equipment.map(({ name }) => name).join(", ") || "No equipment";

  return (
    <button
      type="button"
      onClick={onClick}
      className={`
        group flex w-full overflow-hidden rounded-xl
        border border-gray-200 bg-white text-left
        transition-all duration-200
        hover:border-blue-400 hover:shadow-sm
        ${isGrid ? "h-full flex-col" : "items-center gap-4 p-3"}
      `}
    >
      {/* Exercise thumbnail */}
      <div
        className={`
          flex shrink-0 items-center justify-center
          overflow-hidden bg-gray-100
          ${isGrid ? "aspect-video w-full" : "h-20 w-20 rounded-lg"}
        `}
      >
        {exercise.thumbnailUrl ? (
          <img
            src={exercise.thumbnailUrl}
            alt={exercise.name}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        ) : (
          <Dumbbell
            size={isGrid ? 40 : 26}
            strokeWidth={1.5}
            className="text-gray-400"
          />
        )}
      </div>

      {/* Exercise information */}
      <div
        className={`
          min-w-0 flex-1
          ${isGrid ? "w-full p-4" : ""}
        `}
      >
        <h3 className="truncate font-semibold transition-colors group-hover:text-blue-600">
          {exercise.name}
        </h3>

        <p className="mt-1 truncate text-sm text-gray-500">
          {muscles || "No muscles specified"}
        </p>

        <p className="mt-1 truncate text-xs text-gray-400">{equipment}</p>
      </div>

      {/* List navigation indicator */}
      {!isGrid && <ChevronRight size={20} className="shrink-0 text-gray-400" />}
    </button>
  );
};
