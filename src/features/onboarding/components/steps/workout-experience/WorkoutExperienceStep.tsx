import { Form } from "antd";
import { Dumbbell, Lightbulb } from "lucide-react";

import { StepHeader } from "@/components/StepHeader";
import { InfoPanel } from "@/components/InfoPanel";

import { WorkoutPlanPreference } from "./WorkoutPlanPreference";
import { WorkoutPreferences } from "./WorkoutPreferences";

import { useWorkoutExperience } from "@/features/onboarding/hooks/useWorkoutExperience";

export const WorkoutExperienceStep = () => {
  const { workoutExperience } = useWorkoutExperience();

  const { wantsWorkoutPlan } = workoutExperience;

  return (
    <div className="mx-auto w-full max-w-2xl">
      <StepHeader
        icon={Dumbbell}
        title="Let's talk about workouts"
        description="Tell us about your workout experience and preferences so we can create a plan that fits your lifestyle."
      />

      <Form layout="vertical" component={false}>
        <WorkoutPlanPreference />

        {wantsWorkoutPlan === true && <WorkoutPreferences />}

        <InfoPanel
          icon={Lightbulb}
          title="Train at your own pace"
          description={
            wantsWorkoutPlan === false
              ? "You can enable a personalized workout plan later in your profile."
              : "Your workout plan will be tailored to your experience, preferences and fitness goals."
          }
        />
      </Form>
    </div>
  );
};
