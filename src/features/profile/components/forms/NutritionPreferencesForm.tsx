import { Form, InputNumber, Select, Switch } from "antd";

import { ProfileFormCard } from "../ProfileFormCard";
import { useProfileForm } from "../../hooks/useProfileForm";
import { useUpdateNutritionPreferencesMutation } from "../../api/profile.api";
import { DIET_TYPE_OPTIONS } from "../../constants/profile.constants";

import type { NutritionPreferences } from "../../types/profile.types";

export const NutritionPreferencesForm = ({
  preferences,
}: {
  preferences: NutritionPreferences;
}) => {
  const [update] = useUpdateNutritionPreferencesMutation();

  const formik = useProfileForm<NutritionPreferences>({
    initialValues: {
      wantsNutritionPlan: preferences.wantsNutritionPlan,
      dietType: preferences.dietType,
      mealsPerDay: preferences.mealsPerDay,
      allergies: preferences.allergies,
      intolerances: preferences.intolerances,
      dislikedFoods: preferences.dislikedFoods,
    },

    onSave: (values) => update(values).unwrap(),
  });

  const { values, setFieldValue } = formik;

  return (
    <ProfileFormCard title="Nutrition preferences" formik={formik}>
      <Form.Item label="Personalized nutrition plan">
        <Switch
          checked={values.wantsNutritionPlan}
          onChange={(value) => setFieldValue("wantsNutritionPlan", value)}
        />
      </Form.Item>

      {values.wantsNutritionPlan && (
        <div className="grid grid-cols-1 gap-x-4 md:grid-cols-2">
          <Form.Item label="Diet type">
            <Select
              options={DIET_TYPE_OPTIONS}
              value={values.dietType}
              onChange={(value) => setFieldValue("dietType", value)}
            />
          </Form.Item>

          <Form.Item label="Meals per day">
            <InputNumber
              className="w-full!"
              min={1}
              max={10}
              precision={0}
              value={values.mealsPerDay}
              onChange={(value) => setFieldValue("mealsPerDay", value)}
            />
          </Form.Item>
        </div>
      )}

      <Form.Item label="Food allergies">
        <Select
          mode="tags"
          value={values.allergies}
          placeholder="Add allergies"
          onChange={(value) => setFieldValue("allergies", value)}
        />
      </Form.Item>

      <Form.Item label="Food intolerances">
        <Select
          mode="tags"
          value={values.intolerances}
          placeholder="Add intolerances"
          onChange={(value) => setFieldValue("intolerances", value)}
        />
      </Form.Item>

      <Form.Item label="Disliked foods">
        <Select
          mode="tags"
          value={values.dislikedFoods}
          placeholder="Add foods"
          onChange={(value) => setFieldValue("dislikedFoods", value)}
        />
      </Form.Item>
    </ProfileFormCard>
  );
};
