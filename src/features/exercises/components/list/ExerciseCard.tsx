import { Tag, theme } from "antd";
import {
  ArrowUpRight,
  BicepsFlexed,
  ChevronRight,
  Dumbbell,
} from "lucide-react";

import { ExerciseThumbnail } from "./ExerciseThumbnail";
import { ExerciseStatusTag } from "../management/ExerciseStatusTag";
import { FavoriteExerciseButton } from "../FavoriteExerciseButton";

import { DIFFICULTY_CONFIG } from "@/features/exercises/constants/exercise.constants";

import type {
  ExerciseListItem,
  ExerciseView,
} from "@/features/exercises/types/exercise.types";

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
    <article
      style={{
        backgroundColor: token.colorBgContainer,
        borderColor: token.colorBorderSecondary,
      }}
      className="
        group relative overflow-hidden rounded-xl border
        transition-all duration-200 hover:shadow-md
        hover:border-blue-400
      "
    >
      <button
        type="button"
        onClick={onClick}
        aria-label={`View ${exercise.name}`}
        style={{ color: token.colorText }}
        className={`
          flex h-full w-full cursor-pointer text-left
          focus-visible:outline-2 focus-visible:outline-blue-500
          focus-visible:-outline-offset-2
          ${isGrid ? "flex-col" : "items-center gap-4 p-3 pr-24"}
        `}
      >
        <ExerciseThumbnail
          name={exercise.name}
          imageUrl={exercise.thumbnailUrl}
          muscle={exercise.primaryMuscles[0]?.slug}
          category={exercise.category.slug}
          iconSize={isGrid ? 48 : 28}
          className={isGrid ? "aspect-[16/10] w-full" : "size-20 rounded-lg"}
        />

        <div
          className={`
            flex min-w-0 flex-1 flex-col
            ${isGrid ? "w-full gap-3 p-4" : "gap-1.5"}
          `}
        >
          {/* Metadata */}
          <div className="flex flex-wrap items-center gap-2">
            <span
              style={{ color: token.colorTextSecondary }}
              className="text-xs font-medium"
            >
              {exercise.category.name}
            </span>

            <Tag
              color={difficulty.color}
              variant="filled"
              className="m-0! rounded-md!"
            >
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
          </div>

          {/* Name */}
          <h3
            title={exercise.name}
            className="
              line-clamp-2 text-base font-semibold
              transition-colors group-hover:text-blue-500
            "
          >
            {exercise.name}
          </h3>

          {/* Exercise information */}
          <div
            style={{ color: token.colorTextSecondary }}
            className={`
              text-xs
              ${isGrid ? "space-y-2" : "flex flex-wrap gap-x-4 gap-y-1"}
            `}
          >
            <div className="flex min-w-0 items-center gap-2">
              <BicepsFlexed size={15} className="shrink-0" />

              <span className="truncate">{muscles || "Not specified"}</span>
            </div>

            <div className="flex min-w-0 items-center gap-2">
              <Dumbbell size={15} className="shrink-0" />

              <span className="truncate">{equipment || "Not specified"}</span>
            </div>
          </div>

          {/* Grid footer */}
          {isGrid && (
            <div
              style={{ borderColor: token.colorBorderSecondary }}
              className="
                mt-auto flex items-center justify-between
                border-t pt-3 text-xs font-medium
              "
            >
              <span>View exercise</span>

              <ArrowUpRight
                size={16}
                className="
                  transition-transform
                  group-hover:-translate-y-0.5
                  group-hover:translate-x-0.5
                "
              />
            </div>
          )}
        </div>
      </button>

      {/* Favorite action */}
      <div
        style={{ backgroundColor: token.colorBgContainer }}
        className={`
          absolute z-10 rounded-full
          ${
            isGrid
              ? "right-3 top-3 shadow-sm"
              : "right-10 top-1/2 -translate-y-1/2"
          }
        `}
      >
        <FavoriteExerciseButton exerciseId={exercise.id} iconSize={18} />
      </div>

      {!isGrid && (
        <ChevronRight
          size={18}
          style={{ color: token.colorTextTertiary }}
          className="
            pointer-events-none absolute right-3
            top-1/2 -translate-y-1/2
          "
        />
      )}
    </article>
  );
};
