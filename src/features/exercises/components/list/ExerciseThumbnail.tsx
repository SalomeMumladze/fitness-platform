import { useState } from "react";
import { Spin } from "antd";
import { Dumbbell } from "lucide-react";

import { getExerciseGradient } from "@/features/exercises/constants/exercise.constants";

interface ExerciseThumbnailProps {
  name: string;
  imageUrl?: string | null;
  muscle?: string;
  category?: string;
  className?: string;
  iconSize?: number;
  isLoading?: boolean;
}

export const ExerciseThumbnail = ({
  name,
  imageUrl,
  muscle,
  category,
  className = "",
  iconSize = 48,
  isLoading = false,
}: ExerciseThumbnailProps) => {
  const [failedUrl, setFailedUrl] = useState<string | null>(null);

  const showImage = imageUrl && imageUrl !== failedUrl;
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
          src={imageUrl}
          alt={name}
          loading="lazy"
          onError={() => setFailedUrl(imageUrl)}
          className="absolute inset-0 size-full object-cover"
        />
      ) : (
        <Dumbbell
          aria-hidden="true"
          size={iconSize}
          strokeWidth={1.5}
          className="relative text-white drop-shadow-sm transition-transform duration-300 group-hover:scale-110"
        />
      )}

      {isLoading && (
        <div
          role="status"
          className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-black/30 backdrop-blur-sm"
        >
          <Spin size="large" />

          <span className="text-xs font-medium text-white">
            Loading video...
          </span>
        </div>
      )}
    </div>
  );
};
