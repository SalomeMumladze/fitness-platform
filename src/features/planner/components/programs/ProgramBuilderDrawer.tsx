import { Button, Drawer, Form, Input, InputNumber, Select, Switch } from "antd";
import { initial, label } from "../../constants/planner-program.constants";
import type { PlannerRoutineItem } from "../../types/planner.types";
import { ProgramPhaseFields } from "./ProgramPhaseFields";
import { ProgramWorkoutFields } from "./ProgramWorkoutFields";
import type { TrainingProgramsController } from "../../hooks/useTrainingPrograms";
export function ProgramBuilderDrawer({
  controller,
  routines,
}: {
  controller: TrainingProgramsController;
  routines: PlannerRoutineItem[];
}) {
  const { editor, busy, setEditor, form, save } = controller;
  return (
    <>
      <Drawer
        title={
          editor === "new" ? "Create training program" : "Edit training program"
        }
        open={!!editor}
        onClose={() => {
          if (!busy) setEditor(null);
        }}
        size="large"
        extra={
          <Button type="primary" loading={busy} onClick={() => form.submit()}>
            Save draft
          </Button>
        }
      >
        <Form
          form={form}
          layout="vertical"
          initialValues={initial}
          onFinish={save}
        >
          <Form.Item
            name="name"
            label="Program name"
            rules={[{ required: true, whitespace: true, max: 150 }]}
          >
            <Input maxLength={150} />
          </Form.Item>
          <Form.Item name="description" label="Description">
            <Input.TextArea rows={3} maxLength={2000} />
          </Form.Item>
          <div className="grid grid-cols-2 gap-3">
            <Form.Item
              name="durationWeeks"
              label="Duration (weeks)"
              rules={[{ required: true }]}
            >
              <InputNumber min={1} max={52} precision={0} className="!w-full" />
            </Form.Item>
            <Form.Item name="difficulty" label="Difficulty">
              <Select
                options={["BEGINNER", "INTERMEDIATE", "ADVANCED"].map(
                  (value) => ({ value, label: label(value) }),
                )}
              />
            </Form.Item>
          </div>
          <Form.Item name="goal" label="Goal">
            <Select
              allowClear
              options={[
                "LOSE_WEIGHT",
                "GAIN_WEIGHT",
                "MAINTAIN_WEIGHT",
                "BUILD_MUSCLE",
                "BODY_RECOMPOSITION",
                "IMPROVE_FITNESS",
                "HEALTHY_LIFESTYLE",
              ].map((value) => ({
                value,
                label: value.toLowerCase().replaceAll("_", " "),
              }))}
            />
          </Form.Item>
          <Form.Item
            name="isTemplate"
            label="Reusable template"
            valuePropName="checked"
          >
            <Switch />
          </Form.Item>
          <ProgramPhaseFields controller={controller} />
          <ProgramWorkoutFields controller={controller} routines={routines} />
        </Form>
      </Drawer>
    </>
  );
}
