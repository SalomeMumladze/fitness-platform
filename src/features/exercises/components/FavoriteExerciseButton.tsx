import { Button, Tooltip, type ButtonProps } from "antd";
import { Bookmark } from "lucide-react";

import { useFavoriteExercise } from "../hooks/useFavoriteExercise";

interface FavoriteExerciseButtonProps extends Omit<
  ButtonProps,
  "icon" | "onClick" | "loading" | "children"
> {
  exerciseId: string;
  showLabel?: boolean;
  iconSize?: number;
}

export const FavoriteExerciseButton = ({
  exerciseId,
  showLabel = false,
  iconSize = 20,
  disabled,
  ...buttonProps
}: FavoriteExerciseButtonProps) => {
  const { isFavorite, isLoading, isDisabled, toggleFavorite } =
    useFavoriteExercise(exerciseId);

  const label = isFavorite ? "Remove from favorites" : "Add to favorites";

  return (
    <Tooltip title={showLabel ? undefined : label}>
      <Button
        type={showLabel ? "default" : "text"}
        shape={showLabel ? "round" : "circle"}
        {...buttonProps}
        loading={isLoading}
        disabled={isDisabled || disabled}
        aria-label={label}
        aria-pressed={isFavorite}
        icon={
          <Bookmark
            size={iconSize}
            strokeWidth={2}
            className={`transition-colors ${
              isFavorite
                ? "fill-blue-500 stroke-blue-500"
                : "fill-none stroke-current"
            }`}
          />
        }
        onClick={(event) => {
          event.stopPropagation();
          void toggleFavorite();
        }}
      >
        {showLabel && label}
      </Button>
    </Tooltip>
  );
};
