import { Alert, Button, Empty, Input, Pagination, Spin } from "antd";
import { Search, RotateCcw } from "lucide-react";
import { useNavigate } from "react-router-dom";

import { useExercises } from "../hooks/useExercises";
import { ExerciseCard } from "../components/ExerciseCard";
import { ExerciseCategories } from "../components/ExerciseCategories";
import { ExerciseEquipment } from "../components/ExerciseEquipment";
import { ExerciseMuscles } from "../components/ExerciseMuscles";

export const ExercisesPage = () => {
  const navigate = useNavigate();

  const {
    exercises,
    pagination,
    filters,
    updateFilters,
    resetFilters,
    isLoading,
    isFetching,
    isError,
    refetch,
    page,
    setPage,
    pageSize,
    language,
  } = useExercises();

  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Exercises</h1>
        <p className="mt-1 text-gray-500">Browse and discover new exercises.</p>
      </div>

      <Input
        size="large"
        prefix={<Search size={18} />}
        placeholder="Search exercises..."
        value={filters.search}
        onChange={(event) => updateFilters({ search: event.target.value })}
        allowClear
      />

      <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
        <ExerciseCategories
          language={language}
          selectedCategory={filters.category ?? null}
          onChange={(category) =>
            updateFilters({ category: category ?? undefined })
          }
        />

        <ExerciseMuscles
          language={language}
          value={filters.muscle ?? null}
          onChange={(muscle) => updateFilters({ muscle: muscle ?? undefined })}
        />

        <ExerciseEquipment
          language={language}
          value={filters.equipment ?? null}
          onChange={(equipment) =>
            updateFilters({ equipment: equipment ?? undefined })
          }
        />
      </div>

      <div className="flex items-center justify-between">
        <span className="text-sm text-gray-500">
          {pagination?.total ?? 0} ვარჯიში
        </span>

        <Button
          type="text"
          icon={<RotateCcw size={16} />}
          onClick={resetFilters}
        >
          Reset
        </Button>
      </div>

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
            {exercises.length > 0 ? (
              <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
                {exercises.map((exercise) => (
                  <ExerciseCard
                    key={exercise.id}
                    exercise={exercise}
                    onClick={() => navigate(`/exercises/${exercise.id}`)}
                  />
                ))}
              </div>
            ) : (
              !isFetching && <Empty description="No exercises found." />
            )}
          </div>
        </Spin>
      )}

      {!isError && (pagination?.total ?? 0) > pageSize && (
        <div className="flex justify-center">
          <Pagination
            current={page}
            pageSize={pageSize}
            total={pagination?.total ?? 0}
            onChange={setPage}
            showSizeChanger={false}
            disabled={isFetching}
          />
        </div>
      )}
    </section>
  );
};
