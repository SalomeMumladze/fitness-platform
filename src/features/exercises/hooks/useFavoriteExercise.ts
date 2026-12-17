import { App } from "antd";

import {
  useGetFavoriteExercisesQuery,
  useAddFavoriteExerciseMutation,
  useRemoveFavoriteExerciseMutation,
} from "../api/customExerciseApi";

export const useFavoriteExercise = (exerciseId: string) => {
  const { message } = App.useApp();

  const {
    data: favorites = [],
    isLoading: isInitialLoading,
    isFetching,
    isError,
  } = useGetFavoriteExercisesQuery();

  const [addFavorite, { isLoading: isAdding }] =
    useAddFavoriteExerciseMutation();

  const [removeFavorite, { isLoading: isRemoving }] =
    useRemoveFavoriteExerciseMutation();

  const isFavorite = favorites.includes(exerciseId);

  // Track only the current exercise mutation.
  const isLoading = isAdding || isRemoving;

  const isDisabled = isInitialLoading || isFetching || isError || isLoading;

  const toggleFavorite = async () => {
    if (isDisabled) return;

    try {
      if (isFavorite) {
        await removeFavorite(exerciseId).unwrap();
        message.success("Removed from favorites.");
      } else {
        await addFavorite(exerciseId).unwrap();
        message.success("Added to favorites.");
      }
    } catch {
      message.error("Failed to update favorites.");
    }
  };

  return {
    isFavorite,
    isLoading,
    isDisabled,
    toggleFavorite,
  };
};
