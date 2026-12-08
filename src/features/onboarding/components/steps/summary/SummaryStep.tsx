import { useFormikContext } from "formik";
import { ClipboardCheck, CheckCircle2 } from "lucide-react";

import { StepHeader } from "@/components/StepHeader";
import { InfoPanel } from "@/components/InfoPanel";

import { PersonalSummary } from "./PersonalSummary";
import { WorkoutSummary } from "./WorkoutSummary";
import { LifestyleSummary } from "./LifestyleSummary";

import type { OnboardingValues } from "@/features/onboarding/types/onboarding.types";
import { BMISummary } from "../../BMISummary";

export const SummaryStep = () => {
  const { values } = useFormikContext<OnboardingValues>();

  return (
    <div className="mx-auto w-full max-w-2xl">
      <StepHeader
        icon={ClipboardCheck}
        title="Review your fitness profile"
        description="Review your information before completing your fitness profile."
      />

      <div className="grid gap-6">
        <BMISummary />

        <PersonalSummary values={values} />

        <WorkoutSummary values={values} />

        <LifestyleSummary values={values} />

        <InfoPanel
          icon={CheckCircle2}
          title="Ready to get started?"
          description="Make sure your information is correct. Use the Back button if you need to make any changes."
        />
      </div>
    </div>
  );
};
