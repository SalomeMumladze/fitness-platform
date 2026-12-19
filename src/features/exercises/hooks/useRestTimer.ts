import {
  useCallback,
  useEffect,
  useState,
} from "react";

import {
  formatWorkoutDuration,
} from "../utils/formatWorkoutDuration";

interface RestTimerState {
  exerciseId: string;
  durationSeconds: number;
  endAt: number;
}

export function useRestTimer() {
  const [timer, setTimer] =
    useState<RestTimerState | null>(null);

  const [now, setNow] = useState(Date.now);

  const start = useCallback(
    (
      exerciseId: string,
      durationSeconds: number,
    ) => {
      if (
        !Number.isFinite(durationSeconds) ||
        durationSeconds <= 0
      ) {
        setTimer(null);
        return;
      }

      const currentTime = Date.now();

      setNow(currentTime);

      setTimer({
        exerciseId,
        durationSeconds,

        endAt:
          currentTime + durationSeconds * 1000,
      });
    },
    [],
  );

  const stop = useCallback(() => {
    setTimer(null);
  }, []);

  const adjust = useCallback(
    (seconds: number) => {
      const currentTime = Date.now();

      setNow(currentTime);

      setTimer((current) => {
        if (!current) {
          return current;
        }

        const endAt = Math.max(
          currentTime,
          current.endAt + seconds * 1000,
        );

        return {
          ...current,

          durationSeconds: Math.max(
            1,
            current.durationSeconds + seconds,
          ),

          endAt,
        };
      });
    },
    [],
  );

  const remainingSeconds = timer
    ? Math.max(
        0,
        Math.ceil((timer.endAt - now) / 1000),
      )
    : 0;

  const isRunning =
    timer !== null && remainingSeconds > 0;

  const isFinished =
    timer !== null && remainingSeconds === 0;

  useEffect(() => {
    if (!isRunning) {
      return;
    }

    const interval = window.setInterval(() => {
      setNow(Date.now());
    }, 250);

    return () => {
      window.clearInterval(interval);
    };
  }, [isRunning]);

  const progress = timer
    ? Math.min(
        100,
        Math.max(
          0,
          (
            1 -
            remainingSeconds /
              timer.durationSeconds
          ) * 100,
        ),
      )
    : 0;

  return {
    exerciseId: timer?.exerciseId ?? null,

    remainingSeconds,

    durationSeconds:
      timer?.durationSeconds ?? 0,

    formattedDuration:
      formatWorkoutDuration(remainingSeconds),

    progress,

    isRunning,
    isFinished,

    start,
    stop,
    adjust,
  };
}