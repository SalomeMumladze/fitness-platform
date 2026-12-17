import type { ExerciseMedia } from "../types/exercise.types";

export const getExerciseMediaUrls = (
  media: ExerciseMedia[],
) => {
  const image = media.find(({ type }) => type === "IMAGE");
  const video = media.find(({ type }) => type === "VIDEO");

  return {
    imageUrl: image?.url ?? video?.thumbnailUrl ?? null,
    videoUrl: video?.url ?? null,
  };
};