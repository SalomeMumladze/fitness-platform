import { Progress, Steps } from "antd";

import { ONBOARDING_STEPS } from "../constants/onboarding.constants";

interface OnboardingProgressProps {
  currentStep: number;
  progress: number;
}

export const OnboardingProgress = ({
  currentStep,
  progress,
}: OnboardingProgressProps) => {
  return (
    <>
      <div className="hidden lg:block">
        <Steps
          direction="vertical"
          current={currentStep}
          items={ONBOARDING_STEPS.map((step) => ({
            title: step.title,
            description: step.description,
          }))}
        />
      </div>

      <div className="lg:hidden">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-sm text-gray-500">
            Step {currentStep + 1} of {ONBOARDING_STEPS.length}
          </span>

          <span className="text-sm font-medium">{progress}%</span>
        </div>

        <Progress percent={progress} showInfo={false} strokeColor="#0074E8" />
      </div>
    </>
  );
};
