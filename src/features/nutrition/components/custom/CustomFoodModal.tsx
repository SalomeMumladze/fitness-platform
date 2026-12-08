import { App, Modal, Form, Input, InputNumber, Select, Divider } from "antd";

import { useFormik } from "formik";

import { useLanguage } from "@/features/language/hooks/useLanguage";

import { useGetFoodCategoriesQuery } from "../../api/food.api";

import {
  useCreateCustomFoodMutation,
  useUpdateCustomFoodMutation,
} from "../../api/custom-food.api";

import {
  INITIAL_CUSTOM_FOOD_VALUES,
  CUSTOM_FOOD_NUTRITION_FIELDS,
} from "../../constants/custom-food.constants";

import { FOOD_PREPARATIONS } from "../../constants/food.constants";

import { validateCustomFood } from "../../validation/validateCustomFood";

import type { FoodDetails } from "../../types/food.types";

import type {
  CustomFoodValues,
  CreateCustomFoodPayload,
} from "../../types/custom-food.types";

interface CustomFoodModalProps {
  open: boolean;
  onClose: () => void;
  food?: FoodDetails;
}

export const CustomFoodModal = ({
  open,
  onClose,
  food,
}: CustomFoodModalProps) => {
  const { message } = App.useApp();
  const { language } = useLanguage();

  const isEditing = Boolean(food);

  const { currentData: categories = [], isFetching } =
    useGetFoodCategoriesQuery(language, {
      skip: !open,
    });

  const [createFood, { isLoading: isCreating }] = useCreateCustomFoodMutation();

  const [updateFood, { isLoading: isUpdating }] = useUpdateCustomFoodMutation();

  const isLoading = isCreating || isUpdating;

  const formik = useFormik<CustomFoodValues>({
    initialValues: food
      ? {
          name: food.name,
          brand: food.brand ?? "",
          description: food.description ?? "",
          categoryId: food.category.id,
          preparation: food.preparation,
          calories: food.calories,
          protein: food.protein,
          carbohydrates: food.carbohydrates,
          fat: food.fat,
          fiber: food.fiber,
          sugar: food.sugar,
          barcode: food.barcode ?? "",
        }
      : INITIAL_CUSTOM_FOOD_VALUES,

    enableReinitialize: true,
    validate: validateCustomFood,

    onSubmit: async (values) => {
      const { calories, protein, carbohydrates, fat } = values;

      if (
        calories === null ||
        protein === null ||
        carbohydrates === null ||
        fat === null
      ) {
        return;
      }

      const data: CreateCustomFoodPayload = {
        name: values.name.trim(),
        brand: values.brand.trim(),
        description: values.description.trim(),
        categoryId: values.categoryId,
        preparation: values.preparation,
        calories,
        protein,
        carbohydrates,
        fat,
        fiber: values.fiber ?? undefined,
        sugar: values.sugar ?? undefined,
        barcode: values.barcode.trim(),
      };

      try {
        if (food) {
          await updateFood({
            id: food.id,
            data,
          }).unwrap();
        } else {
          await createFood(data).unwrap();
        }

        message.success(isEditing ? "Food updated." : "Food created.");

        formik.resetForm();
        onClose();
      } catch {
        message.error("Failed to save food.");
      }
    },
  });

  const getError = (name: keyof CustomFoodValues) =>
    formik.touched[name] ? formik.errors[name] : undefined;

  const handleClose = () => {
    if (isLoading) return;

    formik.resetForm();
    onClose();
  };

  return (
    <Modal
      open={open}
      title={isEditing ? "Edit food" : "Create custom food"}
      onCancel={handleClose}
      onOk={() => void formik.submitForm()}
      okText={isEditing ? "Save changes" : "Create food"}
      confirmLoading={isLoading}
      cancelButtonProps={{ disabled: isLoading }}
      maskClosable={!isLoading}
      destroyOnHidden
      width={640}
    >
      <Form
        layout="vertical"
        disabled={isLoading}
        onFinish={() => void formik.submitForm()}
      >
        <Form.Item
          label="Food name"
          required
          validateStatus={getError("name") ? "error" : undefined}
          help={getError("name")}
        >
          <Input
            {...formik.getFieldProps("name")}
            placeholder="e.g. Homemade protein pancakes"
            maxLength={150}
          />
        </Form.Item>

        <div className="grid grid-cols-1 gap-x-4 sm:grid-cols-2">
          <Form.Item label="Brand">
            <Input
              {...formik.getFieldProps("brand")}
              placeholder="Optional"
              maxLength={150}
            />
          </Form.Item>

          <Form.Item label="Barcode">
            <Input
              {...formik.getFieldProps("barcode")}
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
              loading={isFetching}
              placeholder="Select category"
              value={formik.values.categoryId || undefined}
              options={categories.map((category) => ({
                label: category.name,
                value: category.id,
              }))}
              onChange={(value) =>
                void formik.setFieldValue("categoryId", value)
              }
            />
          </Form.Item>

          <Form.Item label="Preparation" required>
            <Select
              value={formik.values.preparation}
              options={FOOD_PREPARATIONS.filter((value) => value !== "ALL").map(
                (value) => ({
                  value,
                  label: value.charAt(0) + value.slice(1).toLowerCase(),
                }),
              )}
              onChange={(value) =>
                void formik.setFieldValue("preparation", value)
              }
            />
          </Form.Item>
        </div>

        <Form.Item label="Description">
          <Input.TextArea
            {...formik.getFieldProps("description")}
            rows={3}
            maxLength={1000}
            showCount
            placeholder="Optional food description"
          />
        </Form.Item>

        <Divider />

        <div className="mb-4">
          <h3 className="font-semibold">Nutritional information</h3>

          <p className="text-sm text-gray-500">
            Enter nutritional values per 100 grams.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-x-4 sm:grid-cols-3">
          {CUSTOM_FOOD_NUTRITION_FIELDS.map(({ name, label, unit, max }) => (
            <Form.Item
              key={name}
              label={label}
              required={name !== "fiber" && name !== "sugar"}
              validateStatus={getError(name) ? "error" : undefined}
              help={getError(name)}
            >
              <InputNumber
                className="w-full!"
                min={0}
                max={max}
                step={0.1}
                suffix={unit}
                value={formik.values[name]}
                placeholder="0"
                onChange={(value) => void formik.setFieldValue(name, value)}
              />
            </Form.Item>
          ))}
        </div>
      </Form>
    </Modal>
  );
};
