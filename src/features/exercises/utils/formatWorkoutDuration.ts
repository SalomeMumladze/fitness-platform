export function formatWorkoutDuration(totalSeconds: number): string {
  const seconds = Math.max(0, Math.floor(totalSeconds));

  const hours = Math.floor(seconds / 3600);

  const minutes = Math.floor((seconds % 3600) / 60);

  const remainingSeconds = seconds % 60;

  const pad = (value: number) => String(value).padStart(2, "0");

  if (hours > 0) {
    return [pad(hours), pad(minutes), pad(remainingSeconds)].join(":");
  }

  return [pad(minutes), pad(remainingSeconds)].join(":");
}
