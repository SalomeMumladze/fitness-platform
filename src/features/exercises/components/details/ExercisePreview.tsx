import { useRef, useState } from "react";
import { Button, Card, theme } from "antd";
import { Play, Pause, Video, Repeat } from "lucide-react";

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

  const [playingUrl, setPlayingUrl] = useState<string | null>(null);
  const [failedUrl, setFailedUrl] = useState<string | null>(null);

  const preview = media
    .filter(({ type }) => type === "VIDEO")
    .sort(
      (a, b) =>
        Number(b.isPrimary) - Number(a.isPrimary) || a.sortOrder - b.sortOrder,
    )[0];

  const hasError = Boolean(preview && failedUrl === preview.url);

  const isPlaying = Boolean(preview && playingUrl === preview.url);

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

      {/* Video preview */}
      <div
        style={{
          backgroundColor: token.colorFillQuaternary,
          borderColor: token.colorBorderSecondary,
        }}
        className="
          relative flex aspect-square w-full
          items-center justify-center overflow-hidden
          border-y
        "
      >
        {!preview || hasError ? (
          <>
            <ExerciseThumbnail
              name={name}
              muscle={muscle}
              category={category}
              iconSize={64}
              className="absolute inset-0 size-full"
            />

            <span
              className="
                absolute bottom-4 rounded-full
                bg-black/30 px-3 py-1.5
                text-xs text-white
              "
            >
              {hasError ? "Video unavailable" : "No video available"}
            </span>
          </>
        ) : (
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
            onError={() => {
              setPlayingUrl(null);
              setFailedUrl(preview.url);
            }}
            className="size-full object-contain"
          />
        )}
      </div>

      {/* Playback controls */}
      {preview && !hasError && (
        <div
          className="
            flex items-center justify-between
            gap-3 px-4 py-3
          "
        >
          <div className="flex items-center gap-2 text-xs text-gray-500">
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
    </Card>
  );
};
