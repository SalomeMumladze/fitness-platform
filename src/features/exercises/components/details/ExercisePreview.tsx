import { Dumbbell } from "lucide-react";

import type { ExerciseMedia } from "../../types/exercise.types";

interface ExercisePreviewProps {
  name: string;
  media: ExerciseMedia[];
}

export const ExercisePreview = ({ name, media }: ExercisePreviewProps) => {
  // Prefer the primary media item.
  const preview = media.find((item) => item.isPrimary) ?? media[0];

  return (
    <div className="flex aspect-video w-full items-center justify-center overflow-hidden rounded-2xl bg-gray-100">
      {!preview ? (
        // Display a fallback when media is unavailable.
        <div className="flex flex-col items-center gap-3 text-gray-400">
          <Dumbbell size={48} strokeWidth={1.5} />
          <span className="text-sm">No preview available</span>
        </div>
      ) : preview.type === "VIDEO" ? (
        // Render a video with native playback controls.
        <video
          key={preview.url}
          src={preview.url}
          poster={preview.thumbnailUrl ?? undefined}
          className="h-full w-full object-contain"
          controls
          playsInline
          preload="metadata"
          aria-label={name}
        />
      ) : (
        // Render an image or animated GIF.
        <img
          src={preview.url}
          alt={name}
          className="h-full w-full object-contain"
        />
      )}
    </div>
  );
};
