import { useState } from "react";

import { Alert, Button, Pagination } from "antd";

import { generatePath, useLocation, useNavigate } from "react-router-dom";
import { useScrollRestoration } from "@/shared/hooks/useScrollRestoration";

import { useExercises } from "../hooks/useExercises";

import { ExerciseList } from "../components/ExerciseList";
import { ExerciseListSkeleton } from "../components/ExerciseListSkeleton";
import { ExerciseFilters } from "../components/ExerciseFilters";
import { FilterDrawer } from "@/components/FilterDrawer";

import { ListToolbar } from "@/components/ListToolbar";

export const ExercisesPage = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [isFilterDrawerOpen, setIsFilterDrawerOpen] = useState(false);

  const {
    language,
    exercises,
    pagination,

    filters,
    activeFilterCount,
    updateFilters,
    resetFilters,

    search,
    setSearch,

    view,
    setView,

    page,
    setPage,
    pageSize,

    isLoading,
    isFetching,
    isError,
    refetch,
  } = useExercises();

  const total = pagination?.total ?? 0;

  const showSkeleton = isLoading || (isFetching && !pagination);

  // Count active filters supported by the current UI.

  // Restore scroll after the current results are available.
  const { saveScrollPosition } = useScrollRestoration({
    key: `${location.pathname}${location.search}`,
    enabled: !showSkeleton && !isError && !isFetching,
    containerId: "app-scroll-container",
  });

  // Save the library position before opening details.
  const handleExerciseClick = (id: string) => {
    saveScrollPosition();

    navigate(generatePath("/exercises/:id", { id }), {
      state: {
        from: `${location.pathname}${location.search}`,
      },
    });
  };

  return (
    <section className="space-y-6">
      <ListToolbar
        search={search}
        view={view}
        total={total}
        activeFilterCount={activeFilterCount}
        isFetching={isFetching}
        searchPlaceholder="Search exercises..."
        singularLabel="exercise"
        pluralLabel="exercises"
        onSearchChange={setSearch}
        onViewChange={setView}
        onOpenFilters={() => setIsFilterDrawerOpen(true)}
        onReset={resetFilters}
      />

      {/* Desktop filters */}
      <div className="hidden md:block">
        <ExerciseFilters
          language={language}
          filters={filters}
          onChange={updateFilters}
        />
      </div>

      <FilterDrawer
        open={isFilterDrawerOpen}
        onClose={() => setIsFilterDrawerOpen(false)}
        onReset={resetFilters}
        submitLabel="Show exercises"
      >
        <ExerciseFilters
          language={language}
          filters={filters}
          onChange={updateFilters}
          vertical
        />
      </FilterDrawer>

      {/* Error state */}
      {isError ? (
        <Alert
          type="error"
          showIcon
          title="Failed to load exercises."
          action={
            <Button size="small" onClick={refetch}>
              Retry
            </Button>
          }
        />
      ) : showSkeleton ? (
        /* Initial and uncached loading state */
        <ExerciseListSkeleton view={view} count={view === "grid" ? 12 : 8} />
      ) : (
        /* Exercise results */
        <div aria-busy={isFetching}>
          <ExerciseList
            exercises={exercises}
            view={view}
            onExerciseClick={handleExerciseClick}
          />
        </div>
      )}

      {/* Server-side pagination */}
      {!isError && total > pageSize && (
        <div className="flex justify-center">
          <Pagination
            current={page}
            pageSize={pageSize}
            total={total}
            onChange={setPage}
            showSizeChanger={false}
            disabled={isFetching}
            responsive
          />
        </div>
      )}
    </section>
  );
};
