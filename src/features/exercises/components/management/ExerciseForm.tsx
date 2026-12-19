import { Divider, Form, Input, Select } from "antd";
import { useFormikContext } from "formik";

import { EXERCISE_TEXT_FIELDS } from "../../constants/exercise-form.constants";
import { EXERCISE_TRACKING_OPTIONS } from "../../constants/exercise-tracking.constants";
import type {
  CustomExerciseValues,
  ExerciseSelectOption,
} from "../../types/custom-exercise.types";

export interface ExerciseFormOptions {
  categories: ExerciseSelectOption[];
  muscles: ExerciseSelectOption[];
  equipment: ExerciseSelectOption[];
  difficulties: ExerciseSelectOption[];
  mechanics: ExerciseSelectOption[];
  forces: ExerciseSelectOption[];
  locations: ExerciseSelectOption[];
}

interface ExerciseFormProps {
  disabled?: boolean;
  options: ExerciseFormOptions;
}

export const ExerciseForm = ({ disabled, options }: ExerciseFormProps) => {
  const {
    values,
    errors,
    touched,
    setFieldValue,
    handleChange,
    handleBlur,
    submitForm,
  } = useFormikContext<CustomExerciseValues>();

  const getError = (name: keyof CustomExerciseValues) =>
    touched[name] && typeof errors[name] === "string"
      ? errors[name]
      : undefined;

  const getFieldProps = (name: keyof CustomExerciseValues) => ({
    validateStatus: getError(name) ? ("error" as const) : undefined,
    help: getError(name),
  });

  return (
    <Form
      layout="vertical"
      disabled={disabled}
      onFinish={() => void submitForm()}
    >
      <Divider titlePlacement="left">Basic information</Divider>

      <Form.Item label="Exercise name" required {...getFieldProps("name")}>
        <Input
          name="name"
          value={values.name}
          onChange={handleChange}
          onBlur={handleBlur}
          maxLength={150}
          placeholder="Enter exercise name"
        />
      </Form.Item>

      <Form.Item label="Description" {...getFieldProps("description")}>
        <Input.TextArea
          name="description"
          value={values.description}
          onChange={handleChange}
          onBlur={handleBlur}
          rows={3}
          maxLength={5000}
          showCount
        />
      </Form.Item>

      <div className="grid grid-cols-1 gap-x-4 sm:grid-cols-2">
        <Form.Item label="Category" required {...getFieldProps("categoryId")}>
          <Select
            showSearch
            optionFilterProp="label"
            placeholder="Select category"
            options={options.categories}
            value={values.categoryId || undefined}
            onChange={(value) => setFieldValue("categoryId", value)}
          />
        </Form.Item>

        <Form.Item label="Difficulty" required {...getFieldProps("difficulty")}>
          <Select
            placeholder="Select difficulty"
            options={options.difficulties}
            value={values.difficulty}
            onChange={(value) => setFieldValue("difficulty", value)}
          />
        </Form.Item>

        <Form.Item label="Mechanic">
          <Select
            placeholder="Select mechanic"
            options={options.mechanics}
            value={values.mechanic}
            onChange={(value) => setFieldValue("mechanic", value)}
          />
        </Form.Item>

        <Form.Item label="Force">
          <Select
            placeholder="Select force"
            options={options.forces}
            value={values.force}
            onChange={(value) => setFieldValue("force", value)}
          />
        </Form.Item>
      </div>

      <Form.Item
        label="Workout locations"
        required
        {...getFieldProps("locations")}
      >
        <Select
          mode="multiple"
          placeholder="Select locations"
          options={options.locations}
          value={values.locations}
          onChange={(value) => setFieldValue("locations", value)}
        />
      </Form.Item>

      <Divider titlePlacement="left">Muscles & equipment</Divider>

      <Form.Item
        label="Primary muscles"
        required
        {...getFieldProps("primaryMuscleIds")}
      >
        <Select
          mode="multiple"
          showSearch
          optionFilterProp="label"
          maxCount={30}
          placeholder="Select primary muscles"
          options={options.muscles.filter(
            ({ value }) => !values.secondaryMuscleIds.includes(value),
          )}
          value={values.primaryMuscleIds}
          onChange={(value) => setFieldValue("primaryMuscleIds", value)}
        />
      </Form.Item>

      <Form.Item
        label="Secondary muscles"
        {...getFieldProps("secondaryMuscleIds")}
      >
        <Select
          mode="multiple"
          showSearch
          optionFilterProp="label"
          maxCount={30}
          placeholder="Select secondary muscles"
          options={options.muscles.filter(
            ({ value }) => !values.primaryMuscleIds.includes(value),
          )}
          value={values.secondaryMuscleIds}
          onChange={(value) => setFieldValue("secondaryMuscleIds", value)}
        />
      </Form.Item>

      <Form.Item label="Equipment">
        <Select
          mode="multiple"
          showSearch
          optionFilterProp="label"
          maxCount={30}
          placeholder="Select equipment"
          options={options.equipment}
          value={values.equipmentIds}
          onChange={(value) => setFieldValue("equipmentIds", value)}
        />
      </Form.Item>

      <Divider titlePlacement="left">Exercise guidance</Divider>

      {EXERCISE_TEXT_FIELDS.map(({ name, label }) => (
        <Form.Item key={name} label={label}>
          <Select
            mode="tags"
            open={false}
            maxCount={30}
            placeholder={`Add ${label.toLowerCase()} and press Enter`}
            value={values[name]}
            onChange={(value: string[]) =>
              setFieldValue(
                name,
                value
                  .map((item) => item.trim())
                  .filter((item) => item && item.length <= 1000),
              )
            }
          />
        </Form.Item>
      ))}
    </Form>
  );
};
