import { useCallback, useEffect, useState } from "react";

import { formatWorkoutDuration } from "../../exercises/utils/formatWorkoutDuration";

interface RestTimerState {
  exerciseId: string;
  durationSeconds: number;
  endAt: number;
}

const STORAGE_PREFIX = "fittrack:rest-timer:";

const getStorageKey = (sessionId: string) => `${STORAGE_PREFIX}${sessionId}`;

const readTimer = (sessionId: string): RestTimerState | null => {
  try {
    const raw = localStorage.getItem(getStorageKey(sessionId));

    if (!raw) return null;

    const timer = JSON.parse(raw) as RestTimerState;

    if (
      typeof timer.exerciseId !== "string" ||
      !Number.isFinite(timer.durationSeconds) ||
      timer.durationSeconds <= 0 ||
      !Number.isFinite(timer.endAt)
    ) {
      return null;
    }

    return timer;
  } catch {
    return null;
  }
};

const persistTimer = (sessionId: string, timer: RestTimerState | null) => {
  try {
    const key = getStorageKey(sessionId);

    if (timer) {
      localStorage.setItem(key, JSON.stringify(timer));
    } else {
      localStorage.removeItem(key);
    }
  } catch {
    // Timer remains functional when storage is unavailable.
  }
};

export const useRestTimer = (sessionId: string) => {
  const [timer, setTimer] = useState<RestTimerState | null>(() =>
    readTimer(sessionId),
  );

  const [now, setNow] = useState(Date.now);

  const remainingSeconds = timer
    ? Math.max(0, Math.ceil((timer.endAt - now) / 1000))
    : 0;

  const isRunning = timer !== null && remainingSeconds > 0;

  const isFinished = timer !== null && remainingSeconds === 0;

  useEffect(() => {
    persistTimer(sessionId, timer);
  }, [sessionId, timer]);

  useEffect(() => {
    if (!isRunning) return;

    const interval = window.setInterval(() => {
      setNow(Date.now());
    }, 250);

    return () => window.clearInterval(interval);
  }, [isRunning]);

  const start = useCallback(
    (exerciseId: string, durationSeconds: number) => {
      if (durationSeconds <= 0) return;

      const timestamp = Date.now();

      const next: RestTimerState = {
        exerciseId,
        durationSeconds,
        endAt: timestamp + durationSeconds * 1000,
      };

      persistTimer(sessionId, next);

      setNow(timestamp);
      setTimer(next);
    },
    [sessionId],
  );

  const stop = useCallback(() => {
    persistTimer(sessionId, null);
    setTimer(null);
  }, [sessionId]);

  const adjust = useCallback((seconds: number) => {
    const timestamp = Date.now();

    setNow(timestamp);

    setTimer((current) => {
      if (!current) return null;

      return {
        ...current,
        durationSeconds: Math.max(1, current.durationSeconds + seconds),
        endAt: Math.max(timestamp, current.endAt + seconds * 1000),
      };
    });
  }, []);

  const progress = timer
    ? Math.min(
        100,
        Math.max(0, (remainingSeconds / timer.durationSeconds) * 100),
      )
    : 0;

  return {
    exerciseId: timer?.exerciseId ?? null,
    durationSeconds: timer?.durationSeconds ?? 0,
    remainingSeconds,
    formattedDuration: formatWorkoutDuration(remainingSeconds),
    progress,
    isRunning,
    isFinished,
    start,
    stop,
    adjust,
  };
};
