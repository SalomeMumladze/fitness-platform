import { Dumbbell, CalendarDays } from "lucide-react";

import { SummarySection } from "./SummarySection";
import { SummaryItem } from "./SummaryItem";

import {
  formatEnum,
  formatList,
  formatMeasurement,
} from "@/features/onboarding/utils/summary.utils";

import type { OnboardingValues } from "@/features/onboarding/types/onboarding.types";

interface WorkoutSummaryProps {
  values: OnboardingValues;
}

export const WorkoutSummary = ({ values }: WorkoutSummaryProps) => {
  const { workoutExperience, workoutSchedule } = values;

  const wantsPlan = workoutExperience.wantsWorkoutPlan === true;

  return (
    <>
      <SummarySection title="Workout experience" icon={Dumbbell}>
        <SummaryItem
          label="Personalized workout plan"
          value={workoutExperience.wantsWorkoutPlan}
        />

        {wantsPlan && (
          <>
            <SummaryItem
              label="Experience"
              value={formatEnum(workoutExperience.experience)}
            />

            <SummaryItem
              label="Preferred workout types"
              value={formatList(workoutExperience.preferredTypes)}
            />
          </>
        )}
      </SummarySection>

      {wantsPlan && (
        <SummarySection title="Workout schedule" icon={CalendarDays}>
          <SummaryItem
            label="Workout location"
            value={formatEnum(workoutSchedule.location)}
          />

          <SummaryItem
            label="Days per week"
            value={workoutSchedule.daysPerWeek}
          />

          <SummaryItem
            label="Workout duration"
            value={formatMeasurement(workoutSchedule.duration, "min")}
          />

          <SummaryItem
            label="Preferred days"
            value={formatList(workoutSchedule.preferredDays)}
          />

          <SummaryItem
            label="Available equipment"
            value={formatList(workoutSchedule.equipment)}
          />
        </SummarySection>
      )}
    </>
  );
};
