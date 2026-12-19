import { ConfigProvider } from "antd";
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
  return (
    <header
      className="
        relative w-full overflow-hidden rounded-2xl
        bg-linear-to-r from-[#1A1836] via-[#42164B] to-[#622347]
        p-5 text-white sm:p-7
      "
    >
      {/* Background decoration */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute -right-20 -top-32
          size-96 rounded-full bg-[#E99856]/25 blur-3xl
        "
      />

      <Dumbbell
        aria-hidden="true"
        size={260}
        strokeWidth={1}
        className="
          pointer-events-none absolute -bottom-20 right-32
          -rotate-25 text-[#E0B4B2]/10
        "
      />

      <div className="relative space-y-5">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-xs text-[#E0B4B2]"
        >
          <span>Training</span>

          <ChevronRight size={14} />

          <span aria-current="page" className="font-medium text-white">
            Exercises
          </span>
        </nav>

        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 items-center gap-4">
            <div
              className="
                flex size-16 shrink-0 items-center justify-center
                rounded-2xl border border-[#E0B4B2]/20
                bg-[#E0B4B2]/10 text-[#E99856]
              "
            >
              <Dumbbell size={30} strokeWidth={1.8} />
            </div>

            <div className="min-w-0">
              <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Exercise Library
              </h1>

              <p className="mt-1.5 text-sm text-[#E0B4B2]">
                Discover exercises and build your next workout.
              </p>
            </div>
          </div>

          <div className="shrink-0">
            <ConfigProvider
              theme={{
                components: {
                  Button: {
                    colorPrimary: "#E99856",
                    colorPrimaryHover: "#E0B4B2",
                    colorPrimaryActive: "#E99856",
                    primaryColor: "#1A1836",
                    primaryShadow: "none",
                  },
                },
              }}
            >
              <AddExerciseButton
                loading={loading}
                disabled={disabled}
                onSelect={onAddExercise}
              />
            </ConfigProvider>
          </div>
        </div>
      </div>
    </header>
  );
};
