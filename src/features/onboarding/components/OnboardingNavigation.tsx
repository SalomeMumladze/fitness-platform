import { Button } from "antd";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";

interface OnboardingNavigationProps {
  isFirstStep: boolean;
  isLastStep: boolean;
  isSubmitting: boolean;
  onBack: () => void;
}

export const OnboardingNavigation = ({
  isFirstStep,
  isLastStep,
  isSubmitting,
  onBack,
}: OnboardingNavigationProps) => (
  <div className="mx-auto mt-8 flex w-full max-w-2xl items-center justify-between gap-3 border-t border-border-light pt-6">
    <Button
      size="large"
      htmlType="button"
      icon={<ArrowLeft size={18} />}
      disabled={isFirstStep || isSubmitting}
      onClick={onBack}
    >
      Back
    </Button>

    <Button
      type="primary"
      size="large"
      htmlType="submit"
      loading={isSubmitting}
      icon={
        isLastStep
          ? <Check size={18} />
          : <ArrowRight size={18} />
      }
      iconPlacement="end"
    >
      {isLastStep ? "Complete setup" : "Continue"}
    </Button>
  </div>
);