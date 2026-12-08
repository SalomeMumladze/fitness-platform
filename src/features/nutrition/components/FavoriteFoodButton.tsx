import { Button, Tooltip } from "antd";
import { Heart } from "lucide-react";

import { useFavoriteFood } from "../hooks/useFavoriteFood";

interface FavoriteFoodButtonProps {
  foodId: string;
}

export const FavoriteFoodButton = ({ foodId }: FavoriteFoodButtonProps) => {
  const { isFavorite, isLoading, isError, toggleFavorite } =
    useFavoriteFood(foodId);

  const label = isFavorite ? "Remove from favorites" : "Add to favorites";

  return (
    <Tooltip title={label}>
      <Button
        type="text"
        shape="circle"
        aria-label={label}
        aria-pressed={isFavorite}
        loading={isLoading}
        disabled={isError}
        icon={
          <Heart
            size={20}
            className={
              isFavorite ? "fill-red-500 text-red-500" : "text-gray-500"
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
