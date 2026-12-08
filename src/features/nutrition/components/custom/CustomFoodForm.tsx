import { Form, Input, Select, Divider } from "antd";
import { useFormikContext } from "formik";

import { useLanguage } from "@/features/language/hooks/useLanguage";

import { useGetFoodCategoriesQuery } from "../../api/food.api";

import { FOOD_PREPARATIONS } from "../../constants/food.constants";

import { CustomFoodImageField } from "./CustomFoodImageField";
import { CustomFoodNutritionFields } from "./CustomFoodNutritionFields";

import type { CustomFoodValues } from "../../types/custom-food.types";

interface CustomFoodFormProps {
  open: boolean;
  disabled: boolean;
  imageUrl: string | null;
  imageFile: File | null;
  imageRemoved: boolean;
  onImageChange: (file: File | null) => void;
  onImageRemove: () => void;
}

export const CustomFoodForm = ({
  open,
  disabled,
  imageUrl,
  imageFile,
  imageRemoved,
  onImageChange,
  onImageRemove,
}: CustomFoodFormProps) => {
  const { language } = useLanguage();

  const {
    values,
    errors,
    touched,
    getFieldProps,
    setFieldValue,
    setFieldTouched,
    submitForm,
  } = useFormikContext<CustomFoodValues>();

  const { currentData: categories = [], isFetching } =
    useGetFoodCategoriesQuery(language, {
      skip: !open,
    });

  const getError = (name: keyof CustomFoodValues) =>
    touched[name] ? errors[name] : undefined;

  return (
    <Form layout="vertical" disabled={disabled} onFinish={() => submitForm()}>
      <CustomFoodImageField
        imageUrl={imageUrl}
        file={imageFile}
        removed={imageRemoved}
        disabled={disabled}
        onChange={onImageChange}
        onRemove={onImageRemove}
      />

      <Divider />

      <Form.Item
        label="Food name"
        required
        validateStatus={getError("name") ? "error" : undefined}
        help={getError("name")}
      >
        <Input
          {...getFieldProps("name")}
          placeholder="Enter food name"
          maxLength={150}
        />
      </Form.Item>

      <div className="grid grid-cols-1 gap-x-4 sm:grid-cols-2">
        <Form.Item label="Brand">
          <Input
            {...getFieldProps("brand")}
            placeholder="Optional"
            maxLength={150}
          />
        </Form.Item>

        <Form.Item label="Barcode">
          <Input
            {...getFieldProps("barcode")}
            placeholder="Optional"
            maxLength={50}
          />
        </Form.Item>

        <Form.Item
          label="Category"
          required
          validateStatus={getError("categoryId") ? "error" : undefined}
          help={getError("categoryId")}
        >
          <Select
            showSearch
            optionFilterProp="label"
            placeholder="Select category"
            loading={isFetching}
            value={values.categoryId || undefined}
            options={categories.map((category) => ({
              label: category.name,
              value: category.id,
            }))}
            onChange={(value) => setFieldValue("categoryId", value)}
            onBlur={() => setFieldTouched("categoryId", true)}
          />
        </Form.Item>

        <Form.Item label="Preparation" required>
          <Select
            value={values.preparation}
            options={FOOD_PREPARATIONS.filter((value) => value !== "ALL").map(
              (value) => ({
                label: value.replaceAll("_", " "),
                value,
              }),
            )}
            onChange={(value) => setFieldValue("preparation", value)}
          />
        </Form.Item>
      </div>

      <Form.Item label="Description">
        <Input.TextArea
          {...getFieldProps("description")}
          placeholder="Optional description"
          rows={3}
          maxLength={1000}
          showCount
        />
      </Form.Item>

      <CustomFoodNutritionFields />
    </Form>
  );
};
