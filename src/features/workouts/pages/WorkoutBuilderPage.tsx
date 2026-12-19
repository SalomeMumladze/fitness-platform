import { useMemo } from "react";
import { App, Button, Result, Spin } from "antd";

import { generatePath, useNavigate, useParams } from "react-router-dom";

import { PATHS } from "@/router/path";
import { useLanguage } from "@/features/language/hooks/useLanguage";

import { WorkoutBuilder } from "../components/builder/WorkoutBuilder";

import { useRoutineMutations } from "../hooks/useRoutineMutations";
import { useRoutineDetails } from "../hooks/useRoutineDetails";

import { mapRoutineToForm } from "../utils/mapRoutineToForm";

import type { CreateRoutinePayload } from "../types/routine.types";

export function WorkoutBuilderPage() {
  const { id } = useParams<{ id: string }>();

  const navigate = useNavigate();
  const { language } = useLanguage();
  const { message } = App.useApp();

  const isEditing = Boolean(id);

  const { routine, isLoading, isFetching, isError, refetch } =
    useRoutineDetails(id, language);

  const { createRoutine, updateRoutine, isSaving } = useRoutineMutations();

  const initialValues = useMemo(
    () => (routine ? mapRoutineToForm(routine) : undefined),
    [routine],
  );
  const handleCancel = () => {
    if (id) {
      navigate(generatePath(PATHS.APP.ROUTINE_DETAILS, { id }));
      return;
    }
    navigate(PATHS.APP.ROUTINES);
  };
  
  const handleSave = async (data: CreateRoutinePayload) => {
    try {
      const routine = id
        ? await updateRoutine({
            id,
            data,
            language,
          }).unwrap()
        : await createRoutine({
            data,
            language,
          }).unwrap();

      message.success(
        id ? "Routine updated successfully" : "Routine created successfully",
      );

      navigate(
        generatePath(PATHS.APP.ROUTINE_DETAILS, {
          id: routine.id,
        }),
        { replace: true },
      );
    } catch {
      message.error(
        id ? "Failed to update routine" : "Failed to create routine",
      );
    }
  };

  if (isEditing && (isLoading || (isFetching && !routine))) {
    return (
      <div className="flex min-h-80 items-center justify-center">
        <Spin size="large" />
      </div>
    );
  }

  if (isEditing && (isError || !initialValues)) {
    return (
      <Result
        status="error"
        title="Unable to load routine"
        extra={[
          <Button key="back" onClick={handleCancel}>
            Back to routines
          </Button>,
          <Button key="retry" type="primary" onClick={() => refetch()}>
            Try again
          </Button>,
        ]}
      />
    );
  }

  return (
    <WorkoutBuilder
      key={id ?? "create"}
      initialValues={isEditing ? initialValues : undefined}
      isEditing={isEditing}
      isSaving={isSaving}
      onSave={handleSave}
      onCancel={handleCancel}
    />
  );
}
