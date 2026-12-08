import { DatePicker, Form, InputNumber, Select } from "antd";

import dayjs from "dayjs";

import { ProfileFormCard } from "../ProfileFormCard";
import { useProfileForm } from "../../hooks/useProfileForm";
import { useUpdatePersonalInfoMutation } from "../../api/profile.api";

import {
  BIOLOGICAL_SEX_OPTIONS,
  MEASUREMENT_SYSTEM_OPTIONS,
} from "../../constants/profile.constants";

import type { PersonalInfo, UserProfile } from "../../types/profile.types";

export const PersonalInfoForm = ({ profile }: { profile: UserProfile }) => {
  const [update] = useUpdatePersonalInfoMutation();

  const formik = useProfileForm<PersonalInfo>({
    initialValues: {
      dateOfBirth: profile.dateOfBirth.slice(0, 10),
      biologicalSex: profile.biologicalSex,
      measurementSystem: profile.measurementSystem,
      heightCm: profile.heightCm,
      weightKg: profile.weightKg,
      bodyFatPercentage: profile.bodyFatPercentage,
    },

    validate: (values) => ({
      ...(!values.dateOfBirth
        ? { dateOfBirth: "Date of birth is required." }
        : {}),

      ...(values.heightCm < 100 || values.heightCm > 250
        ? { heightCm: "Height is outside the supported range." }
        : {}),

      ...(values.weightKg < 30 || values.weightKg > 350
        ? { weightKg: "Weight is outside the supported range." }
        : {}),
    }),

    onSave: (values) => update(values).unwrap(),
  });

  const { values, setFieldValue } = formik;

  const imperial = values.measurementSystem === "IMPERIAL";

  return (
    <ProfileFormCard title="Personal information" formik={formik}>
      <div className="grid grid-cols-1 gap-x-4 md:grid-cols-2">
        <Form.Item
          label="Date of birth"
          required
          help={formik.errors.dateOfBirth}
        >
          <DatePicker
            className="w-full"
            value={values.dateOfBirth ? dayjs(values.dateOfBirth) : null}
            disabledDate={(date) => date.isAfter(dayjs(), "day")}
            onChange={(date) =>
              setFieldValue("dateOfBirth", date?.format("YYYY-MM-DD") ?? "")
            }
          />
        </Form.Item>

        <Form.Item label="Biological sex">
          <Select
            value={values.biologicalSex}
            options={BIOLOGICAL_SEX_OPTIONS}
            onChange={(value) => setFieldValue("biologicalSex", value)}
          />
        </Form.Item>

        <Form.Item label="Measurement system">
          <Select
            value={values.measurementSystem}
            options={MEASUREMENT_SYSTEM_OPTIONS}
            onChange={(value) => setFieldValue("measurementSystem", value)}
          />
        </Form.Item>

        <Form.Item
          label={`Height (${imperial ? "in" : "cm"})`}
          help={formik.errors.heightCm}
          required
        >
          <InputNumber
            className="w-full!"
            precision={1}
            min={imperial ? 100 / 2.54 : 100}
            max={imperial ? 250 / 2.54 : 250}
            value={imperial ? values.heightCm / 2.54 : values.heightCm}
            onChange={(value) => {
              if (value !== null) {
                setFieldValue("heightCm", imperial ? value * 2.54 : value);
              }
            }}
          />
        </Form.Item>

        <Form.Item
          label={`Weight (${imperial ? "lb" : "kg"})`}
          help={formik.errors.weightKg}
          required
        >
          <InputNumber
            className="w-full!"
            precision={1}
            min={imperial ? 30 / 0.45359237 : 30}
            max={imperial ? 350 / 0.45359237 : 350}
            value={imperial ? values.weightKg / 0.45359237 : values.weightKg}
            onChange={(value) => {
              if (value !== null) {
                setFieldValue(
                  "weightKg",
                  imperial ? value * 0.45359237 : value,
                );
              }
            }}
          />
        </Form.Item>

        <Form.Item label="Body fat percentage">
          <InputNumber
            className="w-full!"
            min={0.1}
            max={99.9}
            precision={1}
            suffix="%"
            value={values.bodyFatPercentage}
            onChange={(value) => setFieldValue("bodyFatPercentage", value)}
          />
        </Form.Item>
      </div>
    </ProfileFormCard>
  );
};
