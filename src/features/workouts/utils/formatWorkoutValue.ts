import type { WorkoutTrackingField } from "../types/workout.types";

export const formatWorkoutDuration = (seconds: number): string => {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const remainingSeconds = seconds % 60;

  return (
    [
      hours > 0 ? `${hours}h` : "",
      minutes > 0 ? `${minutes}m` : "",
      remainingSeconds > 0 ? `${remainingSeconds}s` : "",
    ]
      .filter(Boolean)
      .join(" ") || "0s"
  );
};

export const formatWorkoutValue = (
  field: WorkoutTrackingField,
  value: number | null,
): string => {
  if (value === null) return "—";

  switch (field) {
    case "weight":
      return `${value} kg`;

    case "distanceMeters":
      return `${value / 1000} km`;

    case "durationSeconds":
      return formatWorkoutDuration(value);

    case "reps":
      return String(value);
  }
};
