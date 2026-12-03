import { DatePicker, Form, InputNumber } from "antd";
import { CalendarDays, Scale } from "lucide-react";
import dayjs from "dayjs";

import { useFitnessGoal } from "@/features/onboarding/hooks/useFitnessGoal";

export const GoalTargetFields = () => {
  const {
    fitnessGoal,
    personalInfo,
    isMetric,
    showTargetWeight,
    isTargetWeightRequired,
    getFieldProps,
    updateField,
  } = useFitnessGoal();

  if (!fitnessGoal.goal) return null;

  const unit = isMetric ? "kg" : "lb";

  return (
    <div className="mb-2">
      <div className="mb-5 border-b border-border-light pb-3">
        <h3 className="text-base font-semibold text-dark-text">Your target</h3>

        <p className="mt-1 text-xs text-light">
          Define what you would like to achieve.
        </p>
      </div>

      {showTargetWeight && (
        <Form.Item
          label="Target weight"
          htmlFor="targetWeight"
          required={isTargetWeightRequired}
          extra={
            personalInfo.weight !== null
              ? `Your current weight is ${personalInfo.weight} ${unit}.`
              : undefined
          }
          {...getFieldProps("targetWeight")}
        >
          <InputNumber
            id="targetWeight"
            size="large"
            className="w-full!"
            controls={false}
            min={0}
            precision={2}
            prefix={<Scale size={18} className="text-xlight" />}
            suffix={
              <span className="text-sm font-medium text-light">{unit}</span>
            }
            placeholder="Enter your target weight"
            value={fitnessGoal.targetWeight}
            onChange={(value) => updateField("targetWeight", value)}
          />
        </Form.Item>
      )}

      <Form.Item
        htmlFor="targetDate"
        label={
          <div className="flex items-center gap-2">
            <span>Target date</span>

            <span className="rounded-md bg-bg-muted px-2 py-0.5 text-xs font-normal text-light">
              Optional
            </span>
          </div>
        }
        extra="Focus on sustainable progress rather than a strict deadline."
        {...getFieldProps("targetDate")}
      >
        <DatePicker
          id="targetDate"
          size="large"
          className="w-full"
          format="DD/MM/YYYY"
          placeholder="Select your target date"
          minDate={dayjs().add(1, "day").startOf("day")}
          suffixIcon={<CalendarDays size={18} className="text-xlight" />}
          value={fitnessGoal.targetDate ? dayjs(fitnessGoal.targetDate) : null}
          onChange={(date) =>
            updateField("targetDate", date?.format("YYYY-MM-DD") ?? null)
          }
        />
      </Form.Item>
    </div>
  );
};
