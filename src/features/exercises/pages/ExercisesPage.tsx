import { useState } from "react";
import { Alert, Button, Pagination } from "antd";
import { Plus } from "lucide-react";
import { generatePath, useLocation, useNavigate } from "react-router-dom";

import { ListToolbar } from "@/components/ListToolbar";
import { useScrollRestoration } from "@/shared/hooks/useScrollRestoration";

import { useExercises } from "../hooks/useExercises";
import { useCustomExerciseOptions } from "../hooks/useCustomExerciseOptions";

import { ExerciseList } from "../components/list/ExerciseList";
import { ExerciseListSkeleton } from "../components/list/ExerciseListSkeleton";
import { ExerciseFilters } from "../components/filters/ExerciseFilters";
import { ExercisesPageHeader } from "../components/ExercisesPageHeader";
import { ExerciseSort } from "../components/filters/ExerciseSort";
import { MuscleMap } from "../components/muscle-map/MuscleMap";
import { CustomExerciseModal } from "../components/custom/CustomExerciseModal";

import type { MuscleId } from "../components/muscle-map/muscle-map.types";

export const ExercisesPage = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [customExerciseOpen, setCustomExerciseOpen] = useState(false);

  const {
    options: customExerciseOptions,
    isLoading: isOptionsLoading,
    isError: isOptionsError,
  } = useCustomExerciseOptions();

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

  const total = pagination?.total ?? 0;
  const showSkeleton = isLoading || (isFetching && !pagination);

  const currentPath = `${location.pathname}${location.search}`;

  const { saveScrollPosition } = useScrollRestoration({
    key: currentPath,
    enabled: !showSkeleton && !isError && !isFetching,
    containerId: "app-scroll-container",
  });

  const handleExerciseClick = (id: string) => {
    saveScrollPosition();

    navigate(generatePath("/exercises/:id", { id }), {
      state: { from: currentPath },
    });
  };

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <ExercisesPageHeader totalExercises={total} />

        <Button
          type="primary"
          icon={<Plus size={18} />}
          loading={isOptionsLoading}
          disabled={isOptionsError}
          onClick={() => setCustomExerciseOpen(true)}
        >
          Add Exercise
        </Button>
      </div>

      {isOptionsError && (
        <Alert
          type="warning"
          showIcon
          title="Failed to load custom exercise options."
        />
      )}

      <div
        className="
          grid grid-cols-1 items-start gap-6
          xl:grid-cols-[320px_minmax(0,1fr)]
          2xl:grid-cols-[360px_minmax(0,1fr)]
        "
      >
        <aside
          className="
            min-w-0 rounded-2xl border border-neutral-200
            bg-white p-4 xl:sticky xl:top-21
          "
        >
          <MuscleMap
            value={filters.muscle as MuscleId[]}
            onChange={(muscle) => updateFilters({ muscle })}
            defaultGender="female"
            defaultMode="basic"
            defaultView="front"
          />
        </aside>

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

      {customExerciseOpen && (
        <CustomExerciseModal
          open={customExerciseOpen}
          options={customExerciseOptions}
          onClose={() => setCustomExerciseOpen(false)}
        />
      )}
    </section>
  );
};
