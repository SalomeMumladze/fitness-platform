import { App } from "antd";

import {
  useGetFavoriteFoodsQuery,
  useAddFavoriteFoodMutation,
  useRemoveFavoriteFoodMutation,
} from "../api/food.api";

export const useFavoriteFood = (foodId: string) => {
  const { message } = App.useApp();

  const {
    data: favorites = [],
    isFetching,
    isError,
  } = useGetFavoriteFoodsQuery();

  const [addFavorite, { isLoading: isAdding }] = useAddFavoriteFoodMutation();

  const [removeFavorite, { isLoading: isRemoving }] =
    useRemoveFavoriteFoodMutation();

  const isFavorite = favorites.includes(foodId);

  const isLoading = isFetching || isAdding || isRemoving;

  // Toggle the current food's favorite status.
  const toggleFavorite = async () => {
    if (isLoading || isError) return;

    try {
      if (isFavorite) {
        await removeFavorite(foodId).unwrap();
        message.success("Removed from favorites.");
      } else {
        await addFavorite(foodId).unwrap();
        message.success("Added to favorites.");
      }
    } catch {
      message.error("Failed to update favorites.");
    }
  };

  return {
    isFavorite,
    isLoading,
    isError,
    toggleFavorite,
  };
};
