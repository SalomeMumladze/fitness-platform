import { Form, InputNumber, Select } from "antd";

import { ProfileFormCard } from "../ProfileFormCard";
import { useProfileForm } from "../../hooks/useProfileForm";
import { useUpdateHealthMutation } from "../../api/profile.api";
import { HEALTH_ANSWER_OPTIONS } from "../../constants/profile.constants";

import type { HealthInfo } from "../../types/profile.types";

export const HealthForm = ({ health }: { health: HealthInfo }) => {
  const [update] = useUpdateHealthMutation();

  const formik = useProfileForm<HealthInfo>({
    initialValues: {
      hasLimitations: health.hasLimitations,
      limitations: health.limitations,
      sleepHours: health.sleepHours,
      waterIntakeLiters: health.waterIntakeLiters,
    },

    onSave: (values) => update(values).unwrap(),
  });

  const { values, setFieldValue } = formik;

  return (
    <ProfileFormCard title="Health and lifestyle" formik={formik}>
      <Form.Item label="Do you have health limitations?">
        <Select
          options={HEALTH_ANSWER_OPTIONS}
          value={values.hasLimitations}
          onChange={(value) => {
            setFieldValue("hasLimitations", value);

            if (value !== "YES") {
              setFieldValue("limitations", []);
            }
          }}
        />
      </Form.Item>

      {values.hasLimitations === "YES" && (
        <Form.Item label="Health limitations">
          <Select
            mode="tags"
            value={values.limitations}
            onChange={(value) => setFieldValue("limitations", value)}
          />
        </Form.Item>
      )}

      <div className="grid grid-cols-1 gap-x-4 md:grid-cols-2">
        <Form.Item label="Average sleep">
          <InputNumber
            className="w-full!"
            min={0}
            max={24}
            precision={1}
            suffix="hours"
            value={values.sleepHours}
            onChange={(value) => setFieldValue("sleepHours", value)}
          />
        </Form.Item>

        <Form.Item label="Average water intake">
          <InputNumber
            className="w-full!"
            min={0}
            max={15}
            precision={1}
            suffix="L"
            value={values.waterIntakeLiters}
            onChange={(value) => setFieldValue("waterIntakeLiters", value)}
          />
        </Form.Item>
      </div>
    </ProfileFormCard>
  );
};
