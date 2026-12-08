import { useFormikContext } from "formik";
import { Alert, Button, Spin } from "antd";

import { usePreviewOnboardingQuery } from "../api/onboarding.api";
import type { OnboardingValues } from "../types/onboarding.types";

import { NutritionSummary } from "./NutritionSummary";

export const OnboardingNutritionPreview = () => {
  const { values } = useFormikContext<OnboardingValues>();

  const { currentData, isFetching, isError, refetch } =
    usePreviewOnboardingQuery(values);

  if (isFetching) {
    return (
      <div className="flex justify-center py-8">
        <Spin size="large" />
      </div>
    );
  }

  if (isError) {
    return (
      <Alert
        type="error"
        showIcon
        title="Unable to calculate nutrition targets."
        action={<Button onClick={() => refetch()}>Retry</Button>}
      />
    );
  }

  return currentData ? <NutritionSummary preview={currentData} /> : null;
};
