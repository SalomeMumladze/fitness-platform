import { useState } from "react";

import { Alert, Button, Pagination } from "antd";

import { generatePath, useLocation, useNavigate } from "react-router-dom";

import { useScrollRestoration } from "@/shared/hooks/useScrollRestoration";

import { useExercises } from "../hooks/useExercises";

import { ExerciseList } from "../components/ExerciseList";
import { ExerciseListSkeleton } from "../components/ExerciseListSkeleton";
import { ExerciseFilters } from "../components/ExerciseFilters";

import { MuscleMap } from "../components/muscle-map/MuscleMap";

import type { MuscleId } from "../components/muscle-map/muscle-map.types";

import { FilterDrawer } from "@/components/FilterDrawer";
import { ListToolbar } from "@/components/ListToolbar";

export const ExercisesPage = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [isFilterDrawerOpen, setIsFilterDrawerOpen] = useState(false);

  const [selectedMuscles, setSelectedMuscles] = useState<MuscleId[]>([]);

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

  const { saveScrollPosition } = useScrollRestoration({
    key: `${location.pathname}${location.search}`,
    enabled: !showSkeleton && !isError && !isFetching,
    containerId: "app-scroll-container",
  });

  const handleExerciseClick = (id: string) => {
    saveScrollPosition();

    navigate(generatePath("/exercises/:id", { id }), {
      state: {
        from: `${location.pathname}${location.search}`,
      },
    });
  };

  const handleMuscleChange = (muscles: MuscleId[]) => {
    setSelectedMuscles(muscles);
  };

  const handleReset = () => {
    setSelectedMuscles([]);
    resetFilters();
  };

  return (
    <section className="space-y-6">
      {/* Toolbar */}
      <ListToolbar
        search={search}
        view={view}
        total={total}
        activeFilterCount={activeFilterCount + selectedMuscles.length}
        isFetching={isFetching}
        searchPlaceholder="Search exercises..."
        singularLabel="exercise"
        pluralLabel="exercises"
        onSearchChange={setSearch}
        onViewChange={setView}
        onOpenFilters={() => setIsFilterDrawerOpen(true)}
        onReset={handleReset}
      />

      {/* Main layout */}
      <div
        className="
          grid
          grid-cols-1
          items-start
          gap-6
          xl:grid-cols-[320px_minmax(0,1fr)]
          2xl:grid-cols-[360px_minmax(0,1fr)]
        "
      >
        {/* Muscle map */}
        <aside
          className="
            min-w-0
            rounded-2xl
            border
            border-neutral-200
            bg-white
            p-4
            xl:sticky
            xl:top-4
          "
        >
          <MuscleMap
            value={selectedMuscles}
            onChange={handleMuscleChange}
            defaultGender="female"
            defaultMode="basic"
            defaultView="front"
          />
        </aside>

        {/* Exercise library */}
        <div className="min-w-0 space-y-6">
          {/* Desktop filters */}
          <div className="hidden md:block">
            <ExerciseFilters
              language={language}
              filters={filters}
              onChange={updateFilters}
            />
          </div>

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
            <ExerciseListSkeleton
              view={view}
              count={view === "grid" ? 12 : 8}
            />
          ) : (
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
        </div>
      </div>

      {/* Mobile filter drawer */}
      <FilterDrawer
        open={isFilterDrawerOpen}
        onClose={() => setIsFilterDrawerOpen(false)}
        onReset={handleReset}
        submitLabel="Show exercises"
      >
        <ExerciseFilters
          language={language}
          filters={filters}
          onChange={updateFilters}
          vertical
        />
      </FilterDrawer>
    </section>
  );
};
