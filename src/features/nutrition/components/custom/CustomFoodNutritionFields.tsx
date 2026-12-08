import { Divider, Form, InputNumber } from "antd";
import { useFormikContext } from "formik";

import { CUSTOM_FOOD_NUTRITION_FIELDS } from "../../constants/custom-food.constants";

import type { CustomFoodValues } from "../../types/custom-food.types";

export const CustomFoodNutritionFields = () => {
  const { values, errors, touched, setFieldValue, setFieldTouched } =
    useFormikContext<CustomFoodValues>();

  return (
    <>
      <Divider titlePlacement="left">Nutrition per 100 g</Divider>

      <div className="grid grid-cols-2 gap-x-4 sm:grid-cols-3">
        {CUSTOM_FOOD_NUTRITION_FIELDS.map((field) => {
          const error = touched[field.name] ? errors[field.name] : undefined;

          return (
            <Form.Item
              key={field.name}
              label={field.label}
              required={!["fiber", "sugar"].includes(field.name)}
              validateStatus={error ? "error" : undefined}
              help={error}
            >
              <InputNumber
                className="w-full!"
                min={0}
                max={field.max}
                step={0.1}
                suffix={field.unit}
                value={values[field.name]}
                onChange={(value) => setFieldValue(field.name, value)}
                onBlur={() => setFieldTouched(field.name, true)}
              />
            </Form.Item>
          );
        })}
      </div>
    </>
  );
};
