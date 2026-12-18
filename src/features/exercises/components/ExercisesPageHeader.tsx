import { theme } from "antd";
import { Dumbbell, ChevronRight } from "lucide-react";

import { AddExerciseButton } from "./management/AddExerciseButton";

import type { ExerciseScope } from "../types/exercise-management.types";

interface ExercisesPageHeaderProps {
  loading?: boolean;
  disabled?: boolean;
  onAddExercise: (scope: ExerciseScope) => void;
}

export const ExercisesPageHeader = ({
  loading,
  disabled,
  onAddExercise,
}: ExercisesPageHeaderProps) => {
  const { token } = theme.useToken();

  return (
    <header
      style={{
        backgroundColor: token.colorBgContainer,
        borderColor: token.colorBorderSecondary,
      }}
      className="space-y-5 rounded-2xl border p-5 sm:p-6 w-full"
    >
      <nav
        aria-label="Breadcrumb"
        style={{ color: token.colorTextSecondary }}
        className="flex items-center gap-2 text-xs"
      >
        <span>Training</span>

        <ChevronRight size={14} />

        <span
          aria-current="page"
          style={{ color: token.colorText }}
          className="font-medium"
        >
          Exercises
        </span>
      </nav>

      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex min-w-0 items-center gap-4">
          <div
            style={{
              color: token.colorPrimary,
              backgroundColor: token.colorPrimaryBg,
            }}
            className="flex size-14 shrink-0 items-center justify-center rounded-2xl"
          >
            <Dumbbell size={28} strokeWidth={1.8} />
          </div>

          <div className="min-w-0">
            <h1 className="text-xl font-bold tracking-tight md:text-2xl">
              Exercise Library
            </h1>

            <p
              style={{ color: token.colorTextSecondary }}
              className="mt-1 text-sm"
            >
              Find exercises for your next workout.
            </p>
          </div>
        </div>

        <div className="shrink-0">
          <AddExerciseButton
            loading={loading}
            disabled={disabled}
            onSelect={onAddExercise}
          />
        </div>
      </div>
    </header>
  );
};
