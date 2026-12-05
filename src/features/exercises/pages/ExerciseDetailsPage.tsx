import { Alert, Button, Result, Skeleton } from "antd";
import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

import { useExerciseDetails } from "../hooks/useExerciseDetails";

import { ExercisePreview } from "../components/details/ExercisePreview";
import { ExerciseOverview } from "../components/details/ExerciseOverview";
import { ExerciseMuscleGroups } from "../components/details/ExerciseMuscleGroups";
import { ExerciseContent } from "../components/details/ExerciseContent";

import type { Language } from "../types/exercise.types";

const LANGUAGE: Language = "EN";

export const ExerciseDetailsPage = () => {
  const navigate = useNavigate();

  const { exercise, isLoading, isFetching, isError, error, refetch } =
    useExerciseDetails(LANGUAGE);

  // Navigate back to the exercise library.
  const goBack = () => navigate("/exercises");

  // Display a loading skeleton while fetching details.
  if (isLoading || (isFetching && !exercise)) {
    return (
      <div className="space-y-6">
        <Skeleton active paragraph={{ rows: 2 }} />
        <div className="aspect-video animate-pulse rounded-2xl bg-gray-100" />
        <Skeleton active paragraph={{ rows: 6 }} />
      </div>
    );
  }

  // Handle missing exercises.
  if (error && "status" in error && error.status === 404) {
    return (
      <Result
        status="404"
        title="Exercise not found"
        subTitle="The requested exercise is unavailable."
        extra={
          <Button type="primary" onClick={goBack}>
            Back to exercises
          </Button>
        }
      />
    );
  }

  // Handle unexpected request errors.
  if (isError) {
    return (
      <Alert
        type="error"
        showIcon
        title="Failed to load exercise details."
        action={
          <Button size="small" onClick={refetch}>
            Retry
          </Button>
        }
      />
    );
  }

  if (!exercise) {
    return (
      <Result
        status="404"
        title="Exercise unavailable"
        extra={<Button onClick={goBack}>Back to exercises</Button>}
      />
    );
  }

  return (
    <section className="space-y-6">
      {/* Page navigation */}
      <Button type="text" icon={<ArrowLeft size={18} />} onClick={goBack}>
        Back to exercises
      </Button>

      {/* Exercise heading */}
      <div>
        <p className="mb-1 text-sm text-gray-500">{exercise.category.name}</p>

        <h1 className="text-3xl font-bold">{exercise.name}</h1>
      </div>

      {/* Responsive exercise details layout */}
      <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-3">
        {/* Exercise preview and instructions */}
        <div className="min-w-0 space-y-6 xl:col-span-2">
          <ExercisePreview name={exercise.name} media={exercise.media} />

          <ExerciseContent exercise={exercise} />
        </div>

        {/* Exercise metadata and muscle groups */}
        <aside className="min-w-0 space-y-4">
          <ExerciseOverview exercise={exercise} />

          <ExerciseMuscleGroups muscles={exercise.muscles} />
        </aside>
      </div>
    </section>
  );
};
