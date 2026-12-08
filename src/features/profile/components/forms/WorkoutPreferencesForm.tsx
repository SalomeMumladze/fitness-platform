import {
  Form,
  InputNumber,
  Select,
  Switch,
} from "antd";

import { ProfileFormCard } from "../ProfileFormCard";
import { useProfileForm } from "../../hooks/useProfileForm";
import { useUpdateWorkoutPreferencesMutation } from "../../api/profile.api";

import {
  EXPERIENCE_OPTIONS,
  WORKOUT_LOCATION_OPTIONS,
  WEEKDAY_OPTIONS,
} from "../../constants/profile.constants";

import type {
  WorkoutPreferences,
} from "../../types/profile.types";

export const WorkoutPreferencesForm = ({
  preferences,
}: {
  preferences: WorkoutPreferences;
}) => {
  const [update] = useUpdateWorkoutPreferencesMutation();

  const formik = useProfileForm<WorkoutPreferences>({
    initialValues: {
      wantsWorkoutPlan: preferences.wantsWorkoutPlan,
      experience: preferences.experience,
      location: preferences.location,
      daysPerWeek: preferences.daysPerWeek,
      durationMinutes: preferences.durationMinutes,
      preferredDays: preferences.preferredDays,
      preferredTypes: preferences.preferredTypes,
      equipment: preferences.equipment,
    },

    onSave: (values) => update(values).unwrap(),
  });

  const { values, setFieldValue } = formik;

  return (
    <ProfileFormCard
      title="Workout preferences"
      formik={formik}
    >
      <Form.Item label="Personalized workout plan">
        <Switch
          checked={values.wantsWorkoutPlan}
          onChange={(value) =>
            setFieldValue("wantsWorkoutPlan", value)
          }
        />
      </Form.Item>

      {values.wantsWorkoutPlan && (
        <>
          <div className="grid grid-cols-1 gap-x-4 md:grid-cols-2">
            <Form.Item label="Experience">
              <Select
                options={EXPERIENCE_OPTIONS}
                value={values.experience}
                onChange={(value) =>
                  setFieldValue("experience", value)
                }
              />
            </Form.Item>

            <Form.Item label="Workout location">
              <Select
                options={WORKOUT_LOCATION_OPTIONS}
                value={values.location}
                onChange={(value) =>
                  setFieldValue("location", value)
                }
              />
            </Form.Item>

            <Form.Item label="Days per week">
              <InputNumber
                className="w-full!"
                min={1}
                max={7}
                precision={0}
                value={values.daysPerWeek}
                onChange={(value) =>
                  setFieldValue("daysPerWeek", value)
                }
              />
            </Form.Item>

            <Form.Item label="Session duration">
              <InputNumber
                className="w-full!"
                min={5}
                max={180}
                precision={0}
                suffix="min"
                value={values.durationMinutes}
                onChange={(value) =>
                  setFieldValue("durationMinutes", value)
                }
              />
            </Form.Item>
          </div>

          <Form.Item label="Preferred days">
            <Select
              mode="multiple"
              options={WEEKDAY_OPTIONS}
              maxCount={values.daysPerWeek ?? 7}
              value={values.preferredDays}
              onChange={(value) =>
                setFieldValue("preferredDays", value)
              }
            />
          </Form.Item>

          <Form.Item label="Preferred workout types">
            <Select
              mode="tags"
              value={values.preferredTypes}
              onChange={(value) =>
                setFieldValue("preferredTypes", value)
              }
            />
          </Form.Item>

          <Form.Item label="Available equipment">
            <Select
              mode="tags"
              value={values.equipment}
              onChange={(value) =>
                setFieldValue("equipment", value)
              }
            />
          </Form.Item>
        </>
      )}
    </ProfileFormCard>
  );
};