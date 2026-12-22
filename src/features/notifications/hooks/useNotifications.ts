import { useActiveWorkout } from "@/features/workouts/hooks/useActiveWorkout";
import { useGetNotificationCountQuery } from "../api/notificationsApi";
export const useNotifications = () => {
  const { session, hasActiveWorkout, isLoading, isFetching } =
    useActiveWorkout();
  const count = useGetNotificationCountQuery(undefined, {
    pollingInterval: 60000,
    refetchOnFocus: true,
    refetchOnReconnect: true,
  });
  return {
    activeWorkout: hasActiveWorkout ? session : null,
    notificationCount: count.data?.unreadCount ?? 0,
    isLoading: isLoading || count.isLoading,
    isFetching: isFetching || count.isFetching,
  };
};
