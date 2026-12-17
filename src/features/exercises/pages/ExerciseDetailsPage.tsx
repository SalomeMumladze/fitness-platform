import { Alert, Button, Result, Skeleton, Tag } from "antd";
import { ArrowLeft } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";

import { PATHS } from "@/router/path";

import { useExerciseDetails } from "../hooks/useExerciseDetails";
import { useExerciseOptions } from "../hooks/useExerciseOptions";
import { useExercisePermissions } from "../hooks/useExercisePermissions";

import { ExercisePreview } from "../components/details/ExercisePreview";
import { ExerciseContent } from "../components/details/ExerciseContent";
import { ExerciseActions } from "../components/management/ExerciseActions";
import { ExerciseStatusTag } from "../components/management/ExerciseStatusTag";
import { FavoriteExerciseButton } from "../components/FavoriteExerciseButton";

import { DIFFICULTY_CONFIG } from "../constants/exercise.constants";
import { EXERCISE_TRANSLATIONS } from "../constants/exercise.translations";

export const ExerciseDetailsPage = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const { exercise, language, isLoading, isFetching, isError, error, refetch } =
    useExerciseDetails();

  const {
    options,
    isLoading: isOptionsLoading,
    isError: isOptionsError,
  } = useExerciseOptions();

  const { permissions } = useExercisePermissions(exercise);

  const t = EXERCISE_TRANSLATIONS[language];

  const goBack = () => {
    const from = location.state?.from;
    const libraryPath = PATHS.APP.EXERCISES;

    if (
      typeof from === "string" &&
      (from === libraryPath || from.startsWith(`${libraryPath}?`))
    ) {
      navigate(-1);
      return;
    }

    navigate(libraryPath, { replace: true });
  };

  if (isLoading || (isFetching && !exercise)) {
    return (
      <section className="mx-auto max-w-6xl space-y-6">
        <Skeleton.Button active />

        <div className="grid gap-8 lg:grid-cols-[340px_minmax(0,1fr)]">
          <Skeleton.Node active style={{ width: "100%", height: 420 }} />

          <Skeleton active paragraph={{ rows: 12 }} />
        </div>
      </section>
    );
  }

  if (error && "status" in error && error.status === 404) {
    return (
      <Result
        status="404"
        title="Exercise not found"
        extra={<Button onClick={goBack}>Back to exercises</Button>}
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

  const difficulty = DIFFICULTY_CONFIG[exercise.difficulty];

  const primaryMuscle = exercise.muscles.find(({ role }) => role === "PRIMARY");

  const metadata = [
    exercise.category.name,
    exercise.mechanic && t.mechanic[exercise.mechanic],
    exercise.force && t.force[exercise.force],
    ...exercise.equipment.map(({ name }) => name),
    ...exercise.locations.map((value) => t.location[value]),
  ].filter(Boolean);

  const canManage = Boolean(permissions?.canEdit);

  return (
    <section className="mx-auto w-full max-w-6xl space-y-6">
      {/* Page navigation and management actions */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Button type="text" icon={<ArrowLeft size={18} />} onClick={goBack}>
          Back to exercises
        </Button>

        <div className="flex items-center gap-2">
          {canManage && <ExerciseStatusTag isActive={exercise.isActive} />}

          <FavoriteExerciseButton exerciseId={exercise.id} />

          {/* {canManage && !isOptionsLoading && !isOptionsError && ( */}
            <ExerciseActions
              exercise={exercise}
              options={options}
              onDeleted={goBack}
              onVisibilityChanged={goBack}
            />
          {/* )} */}
        </div>
      </div>

      {canManage && isOptionsError && (
        <Alert
          type="warning"
          showIcon
          title="Failed to load exercise management options."
        />
      )}

      <div
        className="
          grid grid-cols-1 items-start gap-8
          lg:grid-cols-[340px_minmax(0,1fr)]
          xl:grid-cols-[380px_minmax(0,1fr)]
        "
      >
        {/* Exercise media */}
        <aside className="min-w-0 lg:sticky lg:top-6">
          <ExercisePreview
            key={exercise.id}
            name={exercise.name}
            media={exercise.media}
            muscle={primaryMuscle?.slug}
            category={exercise.category.slug}
          />
        </aside>

        {/* Exercise information */}
        <article className="min-w-0 space-y-3">
          <header className="space-y-4">
            {exercise.isCustom && (
              <Tag color="blue" className="m-0">
                Custom exercise
              </Tag>
            )}

            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              {exercise.name}
            </h1>

            <div className="flex flex-wrap gap-2">
              <Tag
                color={difficulty.color}
                className="m-0 rounded-full px-3 py-1"
              >
                {t.difficulty[exercise.difficulty]}
              </Tag>

              {metadata.map((label, index) => (
                <Tag
                  key={`${label}-${index}`}
                  className="m-0 rounded-full px-3 py-1"
                >
                  {label}
                </Tag>
              ))}
            </div>
          </header>

          {/* Target muscles */}
          <section className="space-y-2">
            <h2 className="text-lg font-semibold">Muscles worked</h2>

            {exercise.muscles.length ? (
              <div className="flex flex-wrap gap-2">
                {exercise.muscles.map((muscle) => (
                  <Tag
                    key={`${muscle.id}-${muscle.role}`}
                    color={muscle.role === "PRIMARY" ? "volcano" : undefined}
                    className="m-0 rounded-lg px-3 py-1.5 text-sm"
                  >
                    {muscle.name}
                  </Tag>
                ))}
              </div>
            ) : (
              <p className="text-sm text-neutral-500">No muscles specified.</p>
            )}
          </section>

          <ExerciseContent exercise={exercise} />
        </article>
      </div>
    </section>
  );
};
