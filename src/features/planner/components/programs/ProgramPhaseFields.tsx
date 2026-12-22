import {
  Button,
  Card,
  Form,
  Input,
  InputNumber,
  Switch,
  Typography,
} from "antd";
import type { TrainingProgramsController } from "../../hooks/useTrainingPrograms";
export function ProgramPhaseFields({
  controller,
}: {
  controller: TrainingProgramsController;
}) {
  const { duration } = controller;
  return (
    <>
      <Typography.Title level={4}>Training phases</Typography.Title>
      <Form.List name="phases">
        {(fields, { add, remove }) => (
          <div className="space-y-3">
            {fields.map((f) => (
              <Card
                key={f.key}
                size="small"
                extra={
                  <Button type="text" danger onClick={() => remove(f.name)}>
                    Remove
                  </Button>
                }
                title={`Phase ${f.name + 1}`}
              >
                <Form.Item
                  name={[f.name, "name"]}
                  label="Phase name"
                  rules={[{ required: true, max: 150 }]}
                >
                  <Input />
                </Form.Item>
                <div className="grid grid-cols-2 gap-2">
                  <Form.Item
                    name={[f.name, "startWeek"]}
                    label="Start week"
                    rules={[{ required: true }]}
                  >
                    <InputNumber min={1} max={duration} precision={0} />
                  </Form.Item>
                  <Form.Item
                    name={[f.name, "endWeek"]}
                    label="End week"
                    rules={[{ required: true }]}
                  >
                    <InputNumber min={1} max={duration} precision={0} />
                  </Form.Item>
                </div>
                <Form.Item
                  name={[f.name, "isDeload"]}
                  label="Deload phase"
                  valuePropName="checked"
                >
                  <Switch />
                </Form.Item>
              </Card>
            ))}
            <Button
              block
              type="dashed"
              disabled={fields.length >= 52}
              onClick={() =>
                add({ startWeek: 1, endWeek: duration, isDeload: false })
              }
            >
              + Add phase
            </Button>
          </div>
        )}
      </Form.List>
    </>
  );
}
