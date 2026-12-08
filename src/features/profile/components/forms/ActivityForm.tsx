import { Form, InputNumber, Select } from "antd";

import { ProfileFormCard } from "../ProfileFormCard";
import { useProfileForm } from "../../hooks/useProfileForm";
import { useUpdateActivityMutation } from "../../api/profile.api";
import { ACTIVITY_LEVEL_OPTIONS } from "../../constants/profile.constants";

import type { ActivityInfo, UserProfile } from "../../types/profile.types";

export const ActivityForm = ({ profile }: { profile: UserProfile }) => {
  const [update] = useUpdateActivityMutation();

  const formik = useProfileForm<ActivityInfo>({
    initialValues: {
      activityLevel: profile.activityLevel,
      dailySteps: profile.dailySteps,
      currentWorkoutsPerWeek: profile.currentWorkoutsPerWeek,
    },

    onSave: (values) => update(values).unwrap(),
  });

  const { values, setFieldValue } = formik;

  return (
    <ProfileFormCard title="Activity information" formik={formik}>
      <Form.Item label="Activity level">
        <Select
          options={ACTIVITY_LEVEL_OPTIONS}
          value={values.activityLevel}
          onChange={(value) => setFieldValue("activityLevel", value)}
        />
      </Form.Item>

      <div className="grid grid-cols-1 gap-x-4 md:grid-cols-2">
        <Form.Item label="Average daily steps">
          <InputNumber
            className="w-full!"
            min={0}
            max={100000}
            precision={0}
            value={values.dailySteps}
            onChange={(value) => setFieldValue("dailySteps", value)}
          />
        </Form.Item>

        <Form.Item label="Current workouts per week">
          <InputNumber
            className="w-full!"
            min={0}
            max={7}
            precision={0}
            value={values.currentWorkoutsPerWeek}
            onChange={(value) => setFieldValue("currentWorkoutsPerWeek", value)}
          />
        </Form.Item>
      </div>
    </ProfileFormCard>
  );
};
