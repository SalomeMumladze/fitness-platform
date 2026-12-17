import { Tag, theme } from "antd";
import { ChevronRight } from "lucide-react";

import { ExerciseThumbnail } from "./ExerciseThumbnail";

import { DIFFICULTY_CONFIG } from "@/features/exercises/constants/exercise.constants";
import { ExerciseStatusTag } from "../management/ExerciseStatusTag";
import type {
  ExerciseListItem,
  ExerciseView,
} from "@/features/exercises/types/exercise.types";
import { FavoriteExerciseButton } from "../FavoriteExerciseButton";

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
  const { token } = theme.useToken();

  const isGrid = view === "grid";

  const difficulty = DIFFICULTY_CONFIG[exercise.difficulty];

  const muscles = exercise.primaryMuscles.map(({ name }) => name).join(", ");

  const equipment = exercise.equipment.map(({ name }) => name).join(", ");

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`View ${exercise.name}`}
      style={{
        backgroundColor: token.colorBgContainer,
        borderColor: token.colorBorderSecondary,
        color: token.colorText,
      }}
      className={`
        group flex w-full cursor-pointer overflow-hidden
        rounded-2xl border text-left
        transition-all duration-200
        hover:shadow-md relative
        focus-visible:outline-2
        focus-visible:outline-blue-500
        ${isGrid ? "h-full flex-col" : "items-center gap-4 p-3"}
      `}
    >
      {" "}
      <div className="absolute right-2 top-2 z-10 rounded-full bg-white shadow-sm">
        <FavoriteExerciseButton exerciseId={exercise.id} />
      </div>
      <ExerciseThumbnail
        name={exercise.name}
        imageUrl={exercise.thumbnailUrl}
        muscle={exercise.primaryMuscles[0]?.slug}
        category={exercise.category.slug}
        iconSize={isGrid ? 56 : 30}
        className={isGrid ? "aspect-video w-full" : "size-20 rounded-xl"}
      />
      <div
        className={`
          min-w-0 flex-1
          ${isGrid ? "w-full space-y-3 p-4" : "space-y-1"}
        `}
      >
        <div className="flex flex-wrap items-center gap-2">
          <Tag color={difficulty.color} className="m-0!">
            {difficulty.label}
          </Tag>
          {exercise.isCustom && <Tag color="blue">Custom</Tag>}
          <div className="flex flex-wrap items-center gap-2">
            <Tag color={difficulty.color} className="m-0!">
              {difficulty.label}
            </Tag>

            {exercise.isCustom && (
              <Tag color="blue" className="m-0!">
                Custom
              </Tag>
            )}

            {exercise.isActive === false && (
              <ExerciseStatusTag isActive={false} />
            )}

            <span
              style={{ color: token.colorTextSecondary }}
              className="text-xs"
            >
              {exercise.category.name}
            </span>
          </div>

          <span style={{ color: token.colorTextSecondary }} className="text-xs">
            {exercise.category.name}
          </span>
        </div>

        <h3
          title={exercise.name}
          className="
            line-clamp-2 font-semibold
            transition-colors group-hover:text-blue-500
          "
        >
          {exercise.name}
        </h3>

        <div
          style={{ color: token.colorTextSecondary }}
          className="space-y-1 text-sm"
        >
          <p className="truncate">{muscles || "Muscles not specified"}</p>

          <p className="truncate text-xs">
            {equipment || "Equipment not specified"}
          </p>
        </div>
      </div>
      {!isGrid && (
        <ChevronRight
          size={20}
          style={{ color: token.colorTextTertiary }}
          className="shrink-0"
        />
      )}
    </button>
  );
};
