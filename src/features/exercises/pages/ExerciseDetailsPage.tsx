import { Alert, Button, Result, Skeleton } from "antd";
import { ArrowLeft } from "lucide-react";

import { useExerciseDetails } from "../hooks/useExerciseDetails";

import { ExercisePreview } from "../components/details/ExercisePreview";
import { ExerciseOverview } from "../components/details/ExerciseOverview";
import { ExerciseMuscleGroups } from "../components/details/ExerciseMuscleGroups";
import { ExerciseContent } from "../components/details/ExerciseContent";

import { useNavigate, useLocation } from "react-router-dom";
import { PATHS } from "@/router/path";

export const ExerciseDetailsPage = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const { exercise, isLoading, isFetching, isError, error, refetch } =
    useExerciseDetails();

  // Return to the original library history entry.
  const goBack = () => {
    const from = location.state?.from;

    const hasLibraryOrigin =
      typeof from === "string" &&
      (from === PATHS.APP.EXERCISES || from.startsWith(PATHS.APP.EXERCISES));

    if (hasLibraryOrigin) {
      navigate(-1);
      return;
    }

    navigate(PATHS.APP.EXERCISES, {
      replace: true,
    });
  };

  if (isLoading || (isFetching && !exercise)) {
    return (
      <div className="space-y-6">
        <Skeleton active paragraph={{ rows: 2 }} />
        <div className="aspect-video animate-pulse rounded-2xl bg-gray-100" />
        <Skeleton active paragraph={{ rows: 6 }} />
      </div>
    );
  }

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
      <Button type="text" icon={<ArrowLeft size={18} />} onClick={goBack}>
        Back to exercises
      </Button>

      <div>
        <p className="mb-1 text-sm text-gray-500">{exercise.category.name}</p>

        <h1 className="text-3xl font-bold">{exercise.name}</h1>
      </div>

      <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-3">
        <div className="min-w-0 space-y-6 xl:col-span-2">
          <ExercisePreview name={exercise.name} media={exercise.media} />

          <ExerciseContent exercise={exercise} />
        </div>

        <aside className="min-w-0 space-y-4">
          <ExerciseOverview exercise={exercise} />

          <ExerciseMuscleGroups muscles={exercise.muscles} />
        </aside>
      </div>
    </section>
  );
};
