import { Card, Tag, Button } from "antd";
import { Dumbbell, Heart, ArrowUpRight } from "lucide-react";

import type { Exercise } from "../types/exercise.types";

interface ExerciseCardProps {
  exercise: Exercise;
  onClick: (id: string) => void;
  onFavorite: (id: string) => void;
}

const DIFFICULTY_COLORS = {
  BEGINNER: "green",
  INTERMEDIATE: "orange",
  ADVANCED: "red",
} as const;

const DIFFICULTY_LABELS = {
  BEGINNER: "დამწყები",
  INTERMEDIATE: "საშუალო",
  ADVANCED: "მოწინავე",
} as const;

export const ExerciseCard = ({
  exercise,
  onClick,
  onFavorite,
}: ExerciseCardProps) => {
  const primaryMuscles = exercise.muscles.filter(
    ({ role }) => role === "PRIMARY",
  );

  const primaryMedia =
    exercise.media.find(({ isPrimary }) => isPrimary) ?? exercise.media[0];

  const imageUrl =
    primaryMedia?.thumbnailUrl ??
    exercise.media.find(({ type }) => type === "IMAGE")?.url ??
    exercise.media.find(({ type }) => type === "GIF")?.url ??
    null;

  return (
    <Card
      hoverable
      className="group h-full overflow-hidden"
      styles={{ body: { padding: 16 } }}
      onClick={() => onClick(exercise.id)}
      cover={
        <div className="relative aspect-video overflow-hidden bg-slate-100 dark:bg-slate-800">
          {imageUrl ? (
            <img
              src={imageUrl}
              alt={exercise.name}
              loading="lazy"
              className="size-full object-contain transition-transform duration-300 group-hover:scale-105"
            />
          ) : (
            <div className="flex size-full items-center justify-center">
              <Dumbbell
                size={48}
                className="text-slate-400"
                strokeWidth={1.5}
              />
            </div>
          )}

          <div className="absolute right-3 top-3">
            <Button
              shape="circle"
              aria-label="Toggle favorite"
              aria-pressed={exercise.isFavorite}
              icon={
                <Heart
                  size={18}
                  className={
                    exercise.isFavorite ? "fill-red-500 text-red-500" : ""
                  }
                />
              }
              onClick={(event) => {
                event.stopPropagation();
                onFavorite(exercise.id);
              }}
            />
          </div>
        </div>
      }
    >
      <div className="flex flex-col gap-3">
        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            onClick(exercise.id);
          }}
          className="flex w-full cursor-pointer items-center justify-between gap-2 text-left"
        >
          <h3 className="text-base font-semibold">{exercise.name}</h3>

          <ArrowUpRight size={18} className="shrink-0 text-slate-400" />
        </button>

        <div className="flex flex-wrap gap-1">
          {primaryMuscles.map(({ id, name }) => (
            <Tag key={id}>{name}</Tag>
          ))}

          {exercise.equipment.length > 0 ? (
            exercise.equipment.map(({ id, name }) => <Tag key={id}>{name}</Tag>)
          ) : (
            <Tag>ინვენტარის გარეშე</Tag>
          )}

          <Tag color={DIFFICULTY_COLORS[exercise.difficulty]}>
            {DIFFICULTY_LABELS[exercise.difficulty]}
          </Tag>
        </div>

        <div className="border-t border-slate-200 pt-3 text-xs text-slate-500 dark:border-slate-700 dark:text-slate-400">
          {exercise.usageCount > 0
            ? `Completed ${exercise.usageCount} times`
            : "Not tried yet"}
        </div>
      </div>
    </Card>
  );
};
