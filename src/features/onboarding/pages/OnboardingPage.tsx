import type { ComponentType } from "react";
import { FormikProvider } from "formik";
import { Alert, Typography } from "antd";

import { OnboardingLayout } from "../components/OnboardingLayout";
import { OnboardingNavigation } from "../components/OnboardingNavigation";

import { PersonalInfoStep } from "../components/steps/personal-info/PersonalInfoStep";
import { FitnessGoalStep } from "../components/steps/fitness-goal/FitnessGoalStep";
import { ActivityStep } from "../components/steps/activity/ActivityStep";
import { WorkoutExperienceStep } from "../components/steps/workout-experience/WorkoutExperienceStep";
import { WorkoutScheduleStep } from "../components/steps/workout-schedule/WorkoutScheduleStep";
import { NutritionStep } from "../components/steps/nutrition/NutritionStep";
import { HealthStep } from "../components/steps/health/HealthStep";
import { SummaryStep } from "../components/steps/summary/SummaryStep";
import { useOnboarding } from "../hooks/useOnboarding";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { setOnboardingCompleted } from "@/features/auth/store/authSlice";
import { PATHS } from "@/router/path";

import type {
  OnboardingStepId,
  OnboardingValues,
} from "../types/onboarding.types";

const STEP_COMPONENTS: Partial<Record<OnboardingStepId, ComponentType>> = {
  personalInfo: PersonalInfoStep,
  fitnessGoal: FitnessGoalStep,
  activity: ActivityStep,
  workoutExperience: WorkoutExperienceStep,
  workoutSchedule: WorkoutScheduleStep,
  nutrition: NutritionStep,
  health: HealthStep,
  summary: SummaryStep,
};

const OnboardingPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleComplete = async (_values: OnboardingValues) => {
    dispatch(setOnboardingCompleted(true));

    navigate(PATHS.APP.DASHBOARD, {
      replace: true,
    });
  };

  const {
    formik,
    step,
    currentStep,
    progress,
    isFirstStep,
    isLastStep,
    handleBack,
  } = useOnboarding({
    onComplete: handleComplete,
  });

  const StepComponent = STEP_COMPONENTS[step.id];

  return (
    <OnboardingLayout currentStep={currentStep} progress={progress}>
      <FormikProvider value={formik}>
        <form onSubmit={formik.handleSubmit} noValidate>
          <div className="mb-4">
            <Typography.Text className="text-sm font-medium text-primary!">
              Step {currentStep + 1} of 8
            </Typography.Text>
          </div>

          {StepComponent ? (
            <StepComponent />
          ) : (
            <Alert
              type="info"
              showIcon
              title={step.title}
              description="This step is under development."
            />
          )}

          {StepComponent && (
            <OnboardingNavigation
              isFirstStep={isFirstStep}
              isLastStep={isLastStep}
              isSubmitting={formik.isSubmitting}
              onBack={handleBack}
            />
          )}
        </form>
      </FormikProvider>
    </OnboardingLayout>
  );
};

export default OnboardingPage;
