import { useActiveWorkout } from "@/features/workouts/hooks/useActiveWorkout";

export const useNotifications = () => {
  const { session, hasActiveWorkout, isLoading, isFetching } =
    useActiveWorkout();

  const activeWorkout = hasActiveWorkout && session ? session : null;

  return {
    activeWorkout,
    notificationCount: activeWorkout ? 1 : 0,
    isLoading,
    isFetching,
  };
};
