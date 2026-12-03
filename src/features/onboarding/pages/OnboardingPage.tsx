import { FormikProvider } from "formik";
import { Alert, Typography } from "antd";

import { OnboardingLayout } from "../components/OnboardingLayout";
import { OnboardingNavigation } from "../components/OnboardingNavigation";
import { PersonalInfoStep } from "../components/steps/personal-info/PersonalInfoStep";

import { useOnboarding } from "../hooks/useOnboarding";

import type { OnboardingValues } from "../types/onboarding.types";

const OnboardingPage = () => {
  const handleComplete = async (_values: OnboardingValues) => {
    // TODO: Connect the onboarding completion API.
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

  const renderStep = () => {
    switch (step.id) {
      case "personalInfo":
        return <PersonalInfoStep />;

      default:
        return (
          <Alert
            type="info"
            showIcon
            title={step.title}
            description="This step is under development."
          />
        );
    }
  };

  return (
    <OnboardingLayout currentStep={currentStep} progress={progress}>
      <FormikProvider value={formik}>
        <form onSubmit={formik.handleSubmit} noValidate>
          <div className="mb-8">
            <Typography.Text type="secondary">
              Step {currentStep + 1} of 8
            </Typography.Text>

            <Typography.Title level={2} className="m-0!">
              {step.title}
            </Typography.Title>

            <Typography.Text type="secondary">
              {step.description}
            </Typography.Text>
          </div>

          {renderStep()}

          {step.id === "personalInfo" && (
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
