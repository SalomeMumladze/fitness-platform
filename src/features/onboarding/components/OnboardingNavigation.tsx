import { Button } from "antd";

import {
  ArrowLeftOutlined,
  ArrowRightOutlined,
  CheckOutlined,
} from "@ant-design/icons";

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
}: OnboardingNavigationProps) => {
  return (
    <div className="mt-8 flex items-center justify-between border-t border-gray-200 pt-6">
      <Button
        size="large"
        icon={<ArrowLeftOutlined />}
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
        icon={isLastStep ? <CheckOutlined /> : <ArrowRightOutlined />}
        iconPosition="end"
      >
        {isLastStep ? "Get started" : "Continue"}
      </Button>
    </div>
  );
};
