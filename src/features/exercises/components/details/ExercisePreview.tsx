import { useRef, useState } from "react";
import { Button, Card, theme } from "antd";
import { Play, Pause, ImageIcon, Video, Repeat } from "lucide-react";

import { ExerciseThumbnail } from "../list/ExerciseThumbnail";

import type { ExerciseMedia } from "../../types/exercise.types";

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

  const videoRef = useRef<HTMLVideoElement>(null);

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [playingUrl, setPlayingUrl] = useState<string | null>(null);
  const [failedUrls, setFailedUrls] = useState<string[]>([]);

  const sortedMedia = [...media].sort(
    (a, b) =>
      Number(b.isPrimary) - Number(a.isPrimary) || a.sortOrder - b.sortOrder,
  );

  const preview =
    sortedMedia.find(({ id }) => id === selectedId) ?? sortedMedia[0];

  const hasError = preview ? failedUrls.includes(preview.url) : false;

  const isVideo = preview?.type === "VIDEO";

  const isPlaying = Boolean(preview) && playingUrl === preview?.url;

  const handleError = (url: string) => {
    setPlayingUrl(null);

    setFailedUrls((previous) =>
      previous.includes(url) ? previous : [...previous, url],
    );
  };

  const togglePlayback = async () => {
    const video = videoRef.current;

    if (!video) return;

    if (!video.paused) {
      video.pause();
      return;
    }

    try {
      await video.play();
    } catch {
      setPlayingUrl(null);
    }
  };

  return (
    <Card
      className="overflow-hidden"
      styles={{
        body: { padding: 0 },
      }}
    >
      {/* Header */}
      <div className="flex items-center gap-3 p-4">
        <div
          style={{
            backgroundColor: token.colorFillSecondary,
          }}
          className="
            flex size-10 shrink-0 items-center
            justify-center rounded-xl
          "
        >
          <Video size={20} />
        </div>

        <div>
          <h3 className="font-semibold">Exercise demonstration</h3>

          <p className="text-xs text-gray-500">Watch the correct technique</p>
        </div>
      </div>

      {/* Media */}
      <div
        style={{
          backgroundColor: token.colorFillQuaternary,
          borderColor: token.colorBorderSecondary,
        }}
        className="
          flex items-center justify-center
          border-y 
        "
      >
        <div>
          {!preview || hasError ? (
            <>
              <ExerciseThumbnail
                name={name}
                muscle={muscle}
                category={category}
                iconSize={64}
                className="absolute inset-0"
              />

              <span
                className="
                  absolute bottom-4 rounded-full
                  bg-black/30 px-3 py-1.5
                  text-xs text-white
                "
              >
                {hasError ? "Preview unavailable" : "No preview available"}
              </span>
            </>
          ) : isVideo ? (
            <video
              key={preview.url}
              ref={videoRef}
              src={preview.url}
              poster={preview.thumbnailUrl ?? undefined}
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              aria-label={name}
              onPlaying={() => setPlayingUrl(preview.url)}
              onPause={() => setPlayingUrl(null)}
              onError={() => handleError(preview.url)}
              className="size-full object-contain"
            />
          ) : (
            <img
              key={preview.url}
              src={preview.url}
              alt={name}
              onError={() => handleError(preview.url)}
              className="size-full object-contain"
            />
          )}
        </div>
      </div>

      {/* Playback controls */}
      {isVideo && !hasError && (
        <div
          className="
            flex items-center justify-between
            gap-3 px-4 py-3
          "
        >
          <div
            className="
              flex items-center gap-2
              text-xs text-gray-500
            "
          >
            <Repeat size={15} />

            <span>Continuous playback</span>
          </div>

          <Button
            aria-label={isPlaying ? "Pause video" : "Start video"}
            icon={isPlaying ? <Pause size={16} /> : <Play size={16} />}
            onClick={togglePlayback}
          >
            {isPlaying ? "Pause" : "Start"}
          </Button>
        </div>
      )}

      {/* Media gallery */}
      {sortedMedia.length > 1 && (
        <div
          style={{
            borderColor: token.colorBorderSecondary,
          }}
          className="
            flex gap-2 overflow-x-auto
            border-t p-3
          "
        >
          {sortedMedia.map((item, index) => {
            const isSelected = preview?.id === item.id;

            return (
              <button
                key={item.id}
                type="button"
                aria-label={`View media ${index + 1}`}
                aria-pressed={isSelected}
                onClick={() => {
                  setPlayingUrl(null);
                  setSelectedId(item.id);
                }}
                style={{
                  borderColor: isSelected
                    ? token.colorPrimary
                    : token.colorBorderSecondary,
                }}
                className="
                  relative size-16 shrink-0
                  cursor-pointer overflow-hidden
                  rounded-lg border-2
                  transition-opacity hover:opacity-80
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
                  iconSize={20}
                  className="size-full"
                />

                <span
                  className="
                    absolute bottom-1 right-1
                    rounded bg-black/60
                    p-1 text-white
                  "
                >
                  {item.type === "VIDEO" ? (
                    <Play size={10} />
                  ) : (
                    <ImageIcon size={10} />
                  )}
                </span>
              </button>
            );
          })}
        </div>
      )}
    </Card>
  );
};
