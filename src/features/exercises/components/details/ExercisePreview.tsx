import { useRef, useState } from "react";
import { Button, Card, Spin, theme } from "antd";
import { Play, Pause, Video } from "lucide-react";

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
  const [loadedUrl, setLoadedUrl] = useState<string | null>(null);

  const sortedMedia = [...media].sort(
    (a, b) =>
      Number(b.isPrimary) - Number(a.isPrimary) || a.sortOrder - b.sortOrder,
  );

  const video = sortedMedia.find(({ type }) => type === "VIDEO");
  const image = sortedMedia.find(({ type }) => type === "IMAGE");

  const hasError = Boolean(video && failedUrl === video.url);
  const showVideo = Boolean(video && !hasError);
  const isPlaying = Boolean(video && playingUrl === video.url);
  const isLoading = Boolean(showVideo && loadedUrl !== video?.url);

  const togglePlayback = async () => {
    const element = videoRef.current;

    if (!element) return;

    if (!element.paused) {
      element.pause();
      return;
    }

    try {
      await element.play();
    } catch {
      setPlayingUrl(null);
    }
  };

  return (
    <Card
      className="overflow-hidden rounded-2xl!"
      styles={{ body: { padding: 16 } }}
    >
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <div
            style={{
              color: token.colorPrimary,
              backgroundColor: token.colorPrimaryBg,
            }}
            className="flex size-11 shrink-0 items-center justify-center rounded-xl"
          >
            <Video size={21} />
          </div>

          <div className="min-w-0">
            <h3 className="font-semibold">Exercise demonstration</h3>

            <p style={{ color: token.colorTextSecondary }} className="text-xs">
              Watch the correct technique
            </p>
          </div>
        </div>

        <div
          aria-busy={isLoading}
          style={{
            backgroundColor: token.colorFillQuaternary,
          }}
          className="relative flex aspect-4/5 w-full items-center justify-center overflow-hidden rounded-xl"
        >
          {video && showVideo ? (
            <>
              <video
                key={video.url}
                ref={videoRef}
                src={video.url}
                autoPlay
                loop
                muted
                playsInline
                preload="auto"
                aria-label={name}
                onLoadedData={() => setLoadedUrl(video.url)}
                onPlaying={() => {
                  setLoadedUrl(video.url);
                  setPlayingUrl(video.url);
                }}
                onPause={() => setPlayingUrl(null)}
                onError={() => {
                  setPlayingUrl(null);
                  setFailedUrl(video.url);
                }}
                className={`size-full object-contain ${
                  isLoading ? "opacity-0" : "opacity-100"
                }`}
              />

              {isLoading && (
                <div
                  role="status"
                  className="absolute inset-0 flex flex-col items-center justify-center gap-3"
                >
                  <Spin size="large" />

                  <span
                    style={{ color: token.colorTextSecondary }}
                    className="text-xs"
                  >
                    Loading demonstration...
                  </span>
                </div>
              )}
            </>
          ) : (
            <ExerciseThumbnail
              name={name}
              muscle={muscle}
              category={category}
              imageUrl={image?.url ?? video?.thumbnailUrl}
              iconSize={64}
              className="absolute inset-0 size-full"
            />
          )}
        </div>

        {showVideo && (
          <Button
            block
            disabled={isLoading}
            aria-label={isPlaying ? "Pause video" : "Play video"}
            icon={isPlaying ? <Pause size={16} /> : <Play size={16} />}
            onClick={togglePlayback}
          >
            {isPlaying ? "Pause" : "Play"}
          </Button>
        )}
      </div>
    </Card>
  );
};
