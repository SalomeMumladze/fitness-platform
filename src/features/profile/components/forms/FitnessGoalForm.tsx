import { DatePicker, Form, InputNumber, Select } from "antd";

import dayjs from "dayjs";

import { ProfileFormCard } from "../ProfileFormCard";
import { useProfileForm } from "../../hooks/useProfileForm";
import { useUpdateFitnessGoalMutation } from "../../api/profile.api";
import { FITNESS_GOAL_OPTIONS } from "../../constants/profile.constants";

import type { FitnessGoalInfo, UserProfile } from "../../types/profile.types";

export const FitnessGoalForm = ({ profile }: { profile: UserProfile }) => {
  const [update] = useUpdateFitnessGoalMutation();

  const formik = useProfileForm<FitnessGoalInfo>({
    initialValues: {
      goal: profile.goal,
      targetWeightKg: profile.targetWeightKg,
      targetDate: profile.targetDate?.slice(0, 10) ?? null,
    },

    onSave: (values) => update(values).unwrap(),
  });

  const { values, setFieldValue } = formik;

  const imperial = profile.measurementSystem === "IMPERIAL";

  return (
    <ProfileFormCard title="Fitness goals" formik={formik}>
      <div className="grid grid-cols-1 gap-x-4 md:grid-cols-2">
        <Form.Item label="Fitness goal" className="md:col-span-2">
          <Select
            options={FITNESS_GOAL_OPTIONS}
            value={values.goal}
            onChange={(value) => setFieldValue("goal", value)}
          />
        </Form.Item>

        <Form.Item label={`Target weight (${imperial ? "lb" : "kg"})`}>
          <InputNumber
            className="w-full!"
            precision={1}
            min={imperial ? 30 / 0.45359237 : 30}
            max={imperial ? 350 / 0.45359237 : 350}
            value={
              values.targetWeightKg === null
                ? null
                : imperial
                  ? values.targetWeightKg / 0.45359237
                  : values.targetWeightKg
            }
            onChange={(value) =>
              setFieldValue(
                "targetWeightKg",
                value === null ? null : imperial ? value * 0.45359237 : value,
              )
            }
          />
        </Form.Item>

        <Form.Item label="Target date">
          <DatePicker
            className="w-full"
            value={values.targetDate ? dayjs(values.targetDate) : null}
            disabledDate={(date) => !date.isAfter(dayjs(), "day")}
            onChange={(date) =>
              setFieldValue("targetDate", date?.format("YYYY-MM-DD") ?? null)
            }
          />
        </Form.Item>
      </div>
    </ProfileFormCard>
  );
};
