import { useState } from "react";
import { theme } from "antd";
import { Play, ImageIcon } from "lucide-react";

import { ExerciseThumbnail } from "../list/ExerciseThumbnail";

import type { ExerciseMedia } from "@/features/exercises/types/exercise.types";

interface ExercisePreviewProps {
  name: string;
  media: ExerciseMedia[];
  muscle?: string;
  category?: string;
}

export const ExercisePreview = ({
  name,
  media,
  muscle,
  category,
}: ExercisePreviewProps) => {
  const { token } = theme.useToken();

  const [selectedId, setSelectedId] = useState<string | null>(null);

  const [failedUrls, setFailedUrls] = useState<string[]>([]);

  const sortedMedia = [...media].sort(
    (a, b) =>
      Number(b.isPrimary) - Number(a.isPrimary) || a.sortOrder - b.sortOrder,
  );

  const preview =
    sortedMedia.find(({ id }) => id === selectedId) ?? sortedMedia[0];

  const hasError = preview ? failedUrls.includes(preview.url) : false;

  const handleError = (url: string) => {
    setFailedUrls((previous) =>
      previous.includes(url) ? previous : [...previous, url],
    );
  };

  return (
    <div className="space-y-3">
      <div
        style={{ backgroundColor: token.colorFillQuaternary }}
        className="
          relative flex aspect-video w-full items-center
          justify-center overflow-hidden rounded-2xl
        "
      >
        {!preview || hasError ? (
          <>
            <ExerciseThumbnail
              name={name}
              muscle={muscle}
              category={category}
              iconSize={96}
              className="absolute inset-0"
            />

            <span
              className="
                absolute bottom-5 rounded-full
                bg-black/20 px-4 py-2 text-sm text-white
              "
            >
              {hasError ? "Preview unavailable" : "No preview available"}
            </span>
          </>
        ) : preview.type === "VIDEO" ? (
          <video
            key={preview.id}
            src={preview.url}
            poster={preview.thumbnailUrl ?? undefined}
            controls
            playsInline
            preload="metadata"
            aria-label={name}
            onError={() => handleError(preview.url)}
            className="h-full w-full object-contain"
          />
        ) : (
          <img
            key={preview.id}
            src={preview.url}
            alt={name}
            onError={() => handleError(preview.url)}
            className="h-full w-full object-contain"
          />
        )}
      </div>

      {sortedMedia.length > 1 && (
        <div className="flex gap-3 overflow-x-auto pb-2">
          {sortedMedia.map((item, index) => {
            const isSelected = preview?.id === item.id;

            return (
              <button
                key={item.id}
                type="button"
                aria-label={`View media ${index + 1}`}
                aria-pressed={isSelected}
                onClick={() => setSelectedId(item.id)}
                style={{
                  borderColor: isSelected
                    ? token.colorPrimary
                    : token.colorBorderSecondary,
                }}
                className="
                  relative h-20 w-28 shrink-0 cursor-pointer
                  overflow-hidden rounded-xl border-2
                "
              >
                <ExerciseThumbnail
                  name={`${name} ${index + 1}`}
                  imageUrl={
                    item.thumbnailUrl ??
                    (item.type !== "VIDEO" ? item.url : null)
                  }
                  muscle={muscle}
                  category={category}
                  iconSize={24}
                  className="h-full w-full"
                />

                <span
                  className="
                    absolute bottom-1 right-1 rounded-md
                    bg-black/60 p-1 text-white
                  "
                >
                  {item.type === "VIDEO" ? (
                    <Play size={14} />
                  ) : (
                    <ImageIcon size={14} />
                  )}
                </span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
