import { Card, Tag, Button } from "antd";
import { Dumbbell, Heart, ArrowUpRight } from "lucide-react";

import type { Exercise } from "../types/exercise.types";

interface ExerciseCardProps {
  exercise: Exercise;
  onClick: (id: string) => void;
  onFavorite: (id: string) => void;
}

const formatLabel = (value: string) => value.toLowerCase().replaceAll("_", " ");

const DIFFICULTY_COLORS = {
  BEGINNER: "green",
  INTERMEDIATE: "orange",
  ADVANCED: "red",
} as const;

export const ExerciseCard = ({
  exercise,
  onClick,
  onFavorite,
}: ExerciseCardProps) => {
  return (
    <Card
      hoverable
      className="group overflow-hidden"
      styles={{ body: { padding: 16 } }}
      cover={
        <div className="relative aspect-video overflow-hidden bg-slate-100 dark:bg-slate-800">
          {exercise.imageUrl ? (
            <img
              src={exercise.imageUrl}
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
              onClick={() => onFavorite(exercise.id)}
            />
          </div>
        </div>
      }
    >
      <div className="flex flex-col gap-3">
        <button
          type="button"
          onClick={() => onClick(exercise.id)}
          className="flex w-full cursor-pointer items-center justify-between gap-2 text-left"
        >
          <h3 className="text-base font-semibold">{exercise.name}</h3>

          <ArrowUpRight size={18} className="shrink-0 text-slate-400" />
        </button>

        <div className="flex flex-wrap gap-1 capitalize">
          <Tag>{formatLabel(exercise.muscleGroup)}</Tag>

          <Tag>{formatLabel(exercise.equipment)}</Tag>

          <Tag color={DIFFICULTY_COLORS[exercise.difficulty]}>
            {formatLabel(exercise.difficulty)}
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
