import { useGetActiveSessionQuery } from "../api/sessionApi";

export function useActiveWorkout() {
  const { currentData, isLoading, isFetching, isError, error, refetch } =
    useGetActiveSessionQuery(undefined, {
      refetchOnMountOrArgChange: true,
      refetchOnReconnect: true,
    });

  const session = currentData ?? null;

  return {
    session,

    hasActiveWorkout: session?.status === "IN_PROGRESS",

    isLoading,
    isFetching,
    isError,
    error,
    refetch,
  };
}
