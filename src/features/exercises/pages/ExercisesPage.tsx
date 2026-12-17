import { useState, useMemo } from "react";
import { Alert, Button, Pagination } from "antd";
import { generatePath, useLocation, useNavigate } from "react-router-dom";

import { ListToolbar } from "@/components/ListToolbar";
import { useScrollRestoration } from "@/shared/hooks/useScrollRestoration";

import { useExercises } from "../hooks/useExercises";
import { useExerciseOptions } from "../hooks/useExerciseOptions";

import { ExerciseList } from "../components/list/ExerciseList";
import { ExerciseListSkeleton } from "../components/list/ExerciseListSkeleton";
import { ExerciseFilters } from "../components/filters/ExerciseFilters";
import { ExercisesPageHeader } from "../components/ExercisesPageHeader";
import { ExerciseSort } from "../components/filters/ExerciseSort";
import { MuscleMap } from "../components/muscle-map/MuscleMap";

import { ExerciseModal } from "../components/management/ExerciseModal";
import { AddExerciseButton } from "../components/management/AddExerciseButton";
import type { ExerciseScope } from "../types/exercise-management.types";
import { useGetMuscleHierarchyQuery } from "../api/exercisesApi";

export const ExercisesPage = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [exerciseScope, setExerciseScope] = useState<ExerciseScope | null>(
    null,
  );

  const {
    options,
    isLoading: isOptionsLoading,
    isError: isOptionsError,
  } = useExerciseOptions();

  const {
    language,
    exercises,
    pagination,

    filters,
    activeFilterCount,
    updateFilters,
    filterPanel,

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
  const { currentData: muscleGroups } = useGetMuscleHierarchyQuery(language);
  const muscles = useMemo(
    () =>
      muscleGroups?.flatMap(({ children, ...group }) => [group, ...children]) ??
      [],
    [muscleGroups],
  );

  const total = pagination?.total ?? 0;

  const showSkeleton = isLoading || (isFetching && !pagination);

  const currentPath = `${location.pathname}${location.search}`;

  const { saveScrollPosition } = useScrollRestoration({
    key: currentPath,
    enabled: !showSkeleton && !isError && !isFetching,
    containerId: "app-scroll-container",
  });

  // Preserve the library scroll position before navigation.
  const handleExerciseClick = (id: string) => {
    saveScrollPosition();

    navigate(generatePath("/exercises/:id", { id }), {
      state: { from: currentPath },
    });
  };

  return (
    <section className="space-y-6">
      {/* Page header and exercise creation */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <ExercisesPageHeader totalExercises={total} />

        <AddExerciseButton
          loading={isOptionsLoading}
          disabled={isOptionsError}
          onSelect={setExerciseScope}
        />
      </div>

      {isOptionsError && (
        <Alert
          type="warning"
          showIcon
          title="Failed to load exercise options."
        />
      )}

      <div
        className="
          grid grid-cols-1 items-start gap-6
          xl:grid-cols-[320px_minmax(0,1fr)]
          2xl:grid-cols-[360px_minmax(0,1fr)]
        "
      >
        {/* Interactive muscle map */}
        <aside
          className="
            min-w-0 rounded-2xl border border-neutral-200
            bg-white p-4 xl:sticky xl:top-21
          "
        >
          <MuscleMap
            muscles={muscles}
            value={filters.muscle}
            onChange={(muscle) => updateFilters({ muscle })}
            defaultGender="female"
            defaultMode="basic"
            defaultView="front"
          />
        </aside>

        {/* Exercise library */}
        <div className="min-w-0 space-y-6">
          <ListToolbar
            search={search}
            view={view}
            total={total}
            isFetching={isFetching}
            searchPlaceholder="Search exercises..."
            singularLabel="exercise"
            pluralLabel="exercises"
            onSearchChange={setSearch}
            onViewChange={setView}
            filter={{
              open: filterPanel.open,
              count: activeFilterCount,
              onOpenChange: filterPanel.onOpenChange,
              onSubmit: filterPanel.onSubmit,
              onReset: filterPanel.onReset,
              content: (
                <ExerciseFilters
                  language={language}
                  filters={filterPanel.draft}
                  onChange={filterPanel.onChange}
                />
              ),
            }}
            sortContent={
              <ExerciseSort
                value={filters.sort === "NAME_DESC" ? "NAME_DESC" : "NAME_ASC"}
                onChange={(sort) => updateFilters({ sort })}
              />
            }
          />

          {/* Loading, error and results states */}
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

          {/* Pagination */}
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

      {/* Shared system and custom exercise modal */}
      {exerciseScope && (
        <ExerciseModal
          open
          scope={exerciseScope}
          options={options}
          onClose={() => setExerciseScope(null)}
        />
      )}
    </section>
  );
};
