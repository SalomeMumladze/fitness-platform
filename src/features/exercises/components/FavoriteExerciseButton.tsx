import { Button, Tooltip } from "antd";
import { Heart } from "lucide-react";

import { useFavoriteExercise } from "../hooks/useFavoriteExercise";

interface FavoriteExerciseButtonProps {
  exerciseId: string;
}

export const FavoriteExerciseButton = ({
  exerciseId,
}: FavoriteExerciseButtonProps) => {
  const { isFavorite, isLoading, isDisabled, toggleFavorite } =
    useFavoriteExercise(exerciseId);

  const label = isFavorite ? "Remove from favorites" : "Add to favorites";

  return (
    <Tooltip title={label}>
      <Button
        type="text"
        shape="circle"
        loading={isLoading}
        disabled={isDisabled}
        aria-label={label}
        aria-pressed={isFavorite}
        icon={
          <Heart
            size={19}
            className={
              isFavorite
                ? "fill-red-500 text-red-500"
                : "text-gray-500 hover:text-red-500"
            }
          />
        }
        onClick={(event) => {
          event.stopPropagation();
          void toggleFavorite();
        }}
      />
    </Tooltip>
  );
};
