import { useEffect, useState } from "react";

import { formatWorkoutDuration } from "@/features/workouts/utils/formatWorkoutDuration";

export function useWorkoutTimer(startedAt: string, enabled = true) {
  const [now, setNow] = useState(Date.now);

  useEffect(() => {
    if (!enabled) {
      return;
    }

    setNow(Date.now());

    const interval = window.setInterval(() => {
      setNow(Date.now());
    }, 1000);

    return () => {
      window.clearInterval(interval);
    };
  }, [enabled]);

  const startedAtMs = new Date(startedAt).getTime();

  const elapsedSeconds = Number.isFinite(startedAtMs)
    ? Math.max(0, Math.floor((now - startedAtMs) / 1000))
    : 0;

  return {
    elapsedSeconds,

    formattedDuration: formatWorkoutDuration(elapsedSeconds),
  };
}
