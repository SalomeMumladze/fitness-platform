import { Form, InputNumber } from "antd";
import { Footprints } from "lucide-react";

import { NumberSelection } from "@/components/NumberSelection";
import { useActivity } from "@/features/onboarding/hooks/useActivity";
import { WORKOUT_FREQUENCY_OPTIONS } from "@/features/onboarding/constants/activity.constants";

export const DailyMovement = () => {
  const { activity, getFieldProps, updateField } = useActivity();

  return (
    <div className="mb-2">
      <div className="mb-5 border-b border-border-light pb-3">
        <h3 className="text-base font-semibold text-dark-text">
          Daily movement
        </h3>

        <p className="mt-1 text-xs text-light">
          Tell us more about your current activity habits.
        </p>
      </div>

      <Form.Item
        htmlFor="dailySteps"
        label={
          <div className="flex items-center gap-2">
            <span>Average daily steps</span>

            <span className="rounded-md bg-bg-muted px-2 py-0.5 text-xs font-normal text-light">
              Optional
            </span>
          </div>
        }
        extra="Leave empty if you don't track your steps."
        {...getFieldProps("dailySteps")}
      >
        <InputNumber
          id="dailySteps"
          size="large"
          className="w-full!"
          controls={false}
          min={0}
          precision={0}
          step={500}
          prefix={<Footprints size={18} className="text-xlight" />}
          suffix={<span className="text-sm font-medium text-light">steps</span>}
          placeholder="e.g. 8000"
          value={activity.dailySteps}
          onChange={(value) => updateField("dailySteps", value)}
        />
      </Form.Item>

      <Form.Item
        label="Current workouts per week"
        required
        extra="How many workout sessions do you currently complete in a typical week?"
        {...getFieldProps("currentWorkoutsPerWeek")}
      >
        <NumberSelection
          name="activity.currentWorkoutsPerWeek"
          label="Current workouts per week"
          options={WORKOUT_FREQUENCY_OPTIONS}
          value={activity.currentWorkoutsPerWeek}
          formatLabel={(value) => (value === 7 ? "7+" : String(value))}
          onChange={(value) => updateField("currentWorkoutsPerWeek", value)}
        />
      </Form.Item>
    </div>
  );
};
