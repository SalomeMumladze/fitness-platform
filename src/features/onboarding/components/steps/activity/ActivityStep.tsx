import { Form } from "antd";
import { Activity, Lightbulb } from "lucide-react";

import { StepHeader } from "@/components/StepHeader";
import { SelectionCards } from "@/components/SelectionCards";
import { InfoPanel } from "@/components/InfoPanel";

import { DailyMovement } from "./DailyMovement";

import { useActivity } from "@/features/onboarding/hooks/useActivity";
import { ACTIVITY_OPTIONS } from "@/features/onboarding/constants/activity.constants";

export const ActivityStep = () => {
  const { activity, getFieldProps, updateField } = useActivity();

  return (
    <div className="mx-auto w-full max-w-2xl">
      <StepHeader
        icon={Activity}
        title="How active are you?"
        description="Tell us about your current lifestyle so we can better understand your daily energy needs."
      />

      <Form layout="vertical" component={false}>
        <Form.Item
          label="Daily activity level"
          required
          extra="Choose the option that best describes your typical day."
          {...getFieldProps("level")}
        >
          <SelectionCards
            name="activity.level"
            label="Daily activity level"
            options={ACTIVITY_OPTIONS}
            value={activity.level}
            onChange={(value) => updateField("level", value)}
            list
            required
          />
        </Form.Item>

        <DailyMovement />

        <InfoPanel
          icon={Lightbulb}
          title="Be realistic about your activity"
          description="Choose your current activity level, not the level you want to achieve. This helps us create a more accurate starting plan."
        />
      </Form>
    </div>
  );
};
