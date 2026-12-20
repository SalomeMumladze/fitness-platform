import { Alert, Button, Pagination } from "antd";
import { generatePath, useNavigate } from "react-router-dom";

import { PATHS } from "@/router/path";

import { useWorkoutHistory } from "../hooks/useWorkoutHistory";

import { WorkoutHistoryHeader } from "../components/history/WorkoutHistoryHeader";
import { WorkoutHistoryFilters } from "../components/history/WorkoutHistoryFilters";
import { WorkoutHistoryList } from "../components/history/WorkoutHistoryList";
import { WorkoutHistorySkeleton } from "../components/history/WorkoutHistorySkeleton";

export const WorkoutHistoryPage = () => {
  const navigate = useNavigate();

  const {
    workouts,
    pagination,

    search,
    setSearch,

    filters,
    updateFilters,
    resetFilters,
    activeFilterCount,

    page,
    pageSize,
    updatePagination,

    isLoading,
    isFetching,
    isError,
    refetch,
  } = useWorkoutHistory();

  const handleView = (id: string) => {
    navigate(
      generatePath(PATHS.APP.WORKOUT_HISTORY_DETAILS, {
        id,
      }),
    );
  };

  return (
    <section className="min-w-0 space-y-6">
      <WorkoutHistoryHeader
        onStartWorkout={() =>
          navigate(PATHS.APP.WORKOUT_ACTIVE)
        }
      />

      <WorkoutHistoryFilters
        search={search}
        filters={filters}
        total={pagination?.total ?? 0}
        isFetching={isFetching}
        activeFilterCount={activeFilterCount}
        onSearchChange={setSearch}
        onChange={updateFilters}
        onReset={resetFilters}
      />

      {isError ? (
        <Alert
          type="error"
          showIcon
          title="Failed to load workout history"
          description="Please try again."
          action={
            <Button size="small" onClick={refetch}>
              Retry
            </Button>
          }
        />
      ) : isLoading || (isFetching && !pagination) ? (
        <WorkoutHistorySkeleton />
      ) : (
        <>
          <WorkoutHistoryList
            workouts={workouts}
            onView={handleView}
          />

          {!!pagination?.total && (
            <div className="flex min-w-0 justify-center pt-4 sm:justify-end">
              <Pagination
                responsive
                current={page}
                pageSize={pageSize}
                total={pagination.total}
                showSizeChanger
                pageSizeOptions={[10, 20, 50]}
                onChange={updatePagination}
              />
            </div>
          )}
        </>
      )}
    </section>
  );
};