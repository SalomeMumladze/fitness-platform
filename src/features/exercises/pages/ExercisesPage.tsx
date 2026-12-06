import {
  Alert,
  Button,
  Input,
  Pagination,
  Spin,
} from "antd";

import { Search, RotateCcw } from "lucide-react";

import {
  generatePath,
  useNavigate,
  useLocation,
} from "react-router-dom";

import { useExercises } from "../hooks/useExercises";

import { ExerciseList } from "../components/ExerciseList";
import { ExerciseViewSwitcher } from "../components/ExerciseViewSwitcher";
import { ExerciseCategories } from "../components/ExerciseCategories";
import { ExerciseEquipment } from "../components/ExerciseEquipment";
import { ExerciseMuscles } from "../components/ExerciseMuscles";

export const ExercisesPage = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const {
    language,
    exercises,
    pagination,

    filters,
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

  // Preserve the library URL when opening exercise details.
  const handleExerciseClick = (id: string) => {
    navigate(
      generatePath("/exercises/:id", { id }),
      {
        state: {
          from: `${location.pathname}${location.search}`,
        },
      },
    );
  };

  return (
    <section className="space-y-6">
      {/* Page heading */}
      <div>
        <h1 className="text-2xl font-bold">
          Exercises
        </h1>

        <p className="mt-1 text-gray-500">
          Browse and discover new exercises.
        </p>
      </div>

      {/* Exercise search */}
      <Input
        size="large"
        prefix={<Search size={18} />}
        placeholder="Search exercises..."
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        allowClear
        maxLength={100}
      />

      {/* Exercise filters */}
      <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
        <ExerciseCategories
          language={language}
          selectedCategory={filters.category}
          onChange={(category) =>
            updateFilters({
              category: category ?? "ALL",
            })
          }
        />

        <ExerciseMuscles
          language={language}
          value={filters.muscle}
          onChange={(muscle) =>
            updateFilters({
              muscle: muscle ?? "ALL",
            })
          }
        />

        <ExerciseEquipment
          language={language}
          value={filters.equipment}
          onChange={(equipment) =>
            updateFilters({
              equipment: equipment ?? "ALL",
            })
          }
        />
      </div>

      {/* Results toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="text-sm text-gray-500">
          {total} {total === 1 ? "exercise" : "exercises"}
        </span>

        <div className="flex items-center gap-3">
          <Button
            type="text"
            icon={<RotateCcw size={16} />}
            onClick={resetFilters}
          >
            Reset filters
          </Button>

          <ExerciseViewSwitcher
            value={view}
            onChange={setView}
          />
        </div>
      </div>

      {/* Exercise results */}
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
      ) : (
        <Spin spinning={isLoading || isFetching}>
          <div className="min-h-40">
            {!isLoading &&
              (exercises.length > 0 || !isFetching) && (
                <ExerciseList
                  exercises={exercises}
                  view={view}
                  onExerciseClick={handleExerciseClick}
                />
              )}
          </div>
        </Spin>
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
          />
        </div>
      )}
    </section>
  );
};