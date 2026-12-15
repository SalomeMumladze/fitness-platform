import { useState } from "react";
import { Dumbbell } from "lucide-react";

import { getExerciseGradient } from "@/features/exercises/constants/exercise.constants";

interface ExerciseThumbnailProps {
  name: string;
  imageUrl?: string | null;
  muscle?: string;
  category?: string;
  className?: string;
  iconSize?: number;
}

export const ExerciseThumbnail = ({
  name,
  imageUrl,
  muscle,
  category,
  className = "",
  iconSize = 48,
}: ExerciseThumbnailProps) => {
  const [failedUrl, setFailedUrl] = useState<string | null>(null);

  const showImage = Boolean(imageUrl && imageUrl !== failedUrl);

  const gradient = getExerciseGradient(muscle, category);

  return (
    <div
      className={`
        relative isolate flex shrink-0 items-center
        justify-center overflow-hidden
        bg-linear-to-br ${gradient}
        ${className}
      `}
    >
      <div
        aria-hidden="true"
        className="absolute -right-12 -top-12 size-40 rounded-full bg-white/15 blur-2xl"
      />

      <div
        aria-hidden="true"
        className="absolute -bottom-16 -left-8 size-48 rounded-full bg-white/10"
      />

      {showImage ? (
        <img
          src={imageUrl!}
          alt={name}
          loading="lazy"
          onError={() => setFailedUrl(imageUrl ?? null)}
          className="absolute inset-0 h-full w-full object-cover"
        />
      ) : (
        <Dumbbell
          aria-hidden="true"
          size={iconSize}
          strokeWidth={1.5}
          className="
            relative text-white drop-shadow-sm
            transition-transform duration-300
            group-hover:scale-110
          "
        />
      )}
    </div>
  );
};
