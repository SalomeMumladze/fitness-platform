import type { ComponentType } from "react";
import { FormikProvider } from "formik";
import { Alert, Typography, message } from "antd";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

import { PATHS } from "@/router/path";
import { setOnboardingCompleted } from "@/features/auth/store/authSlice";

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
import { useCompleteOnboardingMutation } from "../api/onboarding.api";

import type {
  OnboardingStepId,
  OnboardingValues,
} from "../types/onboarding.types";

const STEP_COMPONENTS: Record<OnboardingStepId, ComponentType> = {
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

  const [messageApi, contextHolder] = message.useMessage();

  const [completeOnboarding, { isLoading }] = useCompleteOnboardingMutation();

  const handleComplete = async (values: OnboardingValues) => {
    try {
      const response = await completeOnboarding(values).unwrap();

      dispatch(setOnboardingCompleted(response));

      messageApi.success("Your profile is ready!");

      navigate(PATHS.APP.DASHBOARD, {
        replace: true,
      });
    } catch {
      messageApi.error("Unable to complete onboarding. Please try again.");
    }
  };

  const {
    formik,
    step,
    currentStep,
    totalSteps,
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
      {contextHolder}

      <FormikProvider value={formik}>
        <form onSubmit={formik.handleSubmit} noValidate>
          <div className="mb-4">
            <Typography.Text className="text-sm font-medium text-primary!">
              Step {currentStep + 1} of {totalSteps}
            </Typography.Text>
          </div>

          {formik.status?.error && (
            <Alert
              className="mb-4"
              type="error"
              showIcon
              title={formik.status.error}
            />
          )}

          <StepComponent />

          <OnboardingNavigation
            isFirstStep={isFirstStep}
            isLastStep={isLastStep}
            isSubmitting={formik.isSubmitting || isLoading}
            onBack={handleBack}
          />
        </form>
      </FormikProvider>
    </OnboardingLayout>
  );
};

export default OnboardingPage;
