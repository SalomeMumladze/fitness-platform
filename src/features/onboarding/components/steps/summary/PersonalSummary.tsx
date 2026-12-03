import { UserRound, Target, Activity } from "lucide-react";

import { SummarySection } from "./SummarySection";
import { SummaryItem } from "./SummaryItem";

import {
  formatAge,
  formatDate,
  formatEnum,
  formatList,
  formatMeasurement,
} from "@/features/onboarding/utils/summary.utils";

import type { OnboardingValues } from "@/features/onboarding/types/onboarding.types";

interface PersonalSummaryProps {
  values: OnboardingValues;
}

export const PersonalSummary = ({ values }: PersonalSummaryProps) => {
  const { personalInfo, fitnessGoal, activity } = values;

  const isMetric = personalInfo.measurementSystem === "METRIC";
  const weightUnit = isMetric ? "kg" : "lb";
  const heightUnit = isMetric ? "cm" : "in";

  return (
    <>
      <SummarySection title="Personal information" icon={UserRound}>
        <SummaryItem label="Age" value={formatAge(personalInfo.dateOfBirth)} />

        <SummaryItem
          label="Date of birth"
          value={formatDate(personalInfo.dateOfBirth)}
        />

        <SummaryItem
          label="Biological sex"
          value={formatEnum(personalInfo.biologicalSex)}
        />

        <SummaryItem
          label="Measurement system"
          value={formatEnum(personalInfo.measurementSystem)}
        />

        <SummaryItem
          label="Height"
          value={formatMeasurement(personalInfo.height, heightUnit)}
        />

        <SummaryItem
          label="Current weight"
          value={formatMeasurement(personalInfo.weight, weightUnit)}
        />

        <SummaryItem
          label="Body fat"
          value={formatMeasurement(personalInfo.bodyFatPercentage, "%")}
        />
      </SummarySection>

      <SummarySection title="Fitness goals" icon={Target}>
        <SummaryItem
          label="Primary goal"
          value={formatEnum(fitnessGoal.goal)}
        />

        <SummaryItem
          label="Target weight"
          value={formatMeasurement(fitnessGoal.targetWeight, weightUnit)}
        />

        <SummaryItem
          label="Target date"
          value={formatDate(fitnessGoal.targetDate)}
        />

        <SummaryItem
          label="Focus areas"
          value={formatList(fitnessGoal.focusAreas)}
        />
      </SummarySection>

      <SummarySection title="Activity level" icon={Activity}>
        <SummaryItem
          label="Daily activity"
          value={formatEnum(activity.level)}
        />

        <SummaryItem
          label="Average daily steps"
          value={activity.dailySteps?.toLocaleString()}
        />

        <SummaryItem
          label="Current workouts per week"
          value={
            activity.currentWorkoutsPerWeek === 7
              ? "7+"
              : activity.currentWorkoutsPerWeek
          }
        />
      </SummarySection>
    </>
  );
};
