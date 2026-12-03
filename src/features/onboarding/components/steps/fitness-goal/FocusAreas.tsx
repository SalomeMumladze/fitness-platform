import { Form } from "antd";

import { MultiSelectChips } from "@/components/MultiSelectChips";
import { useFitnessGoal } from "@/features/onboarding/hooks/useFitnessGoal";
import { FOCUS_AREA_OPTIONS } from "@/features/onboarding/constants/fitness-goal.constants";

export const FocusAreas = () => {
  const { fitnessGoal, getFieldProps, updateField } = useFitnessGoal();

  return (
    <Form.Item
      label={
        <div className="flex items-center gap-2">
          <span>Focus areas</span>

          <span className="rounded-md bg-bg-muted px-2 py-0.5 text-xs font-normal text-light">
            Optional
          </span>
        </div>
      }
      extra="Select the muscle groups you would like to focus on."
      {...getFieldProps("focusAreas")}
    >
      <MultiSelectChips
        label="Focus areas"
        options={FOCUS_AREA_OPTIONS}
        value={fitnessGoal.focusAreas}
        exclusiveValue="FULL_BODY"
        onChange={(value) => updateField("focusAreas", value)}
      />
    </Form.Item>
  );
};
