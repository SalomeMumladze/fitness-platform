import {
  Button,
  Card,
  Form,
  Input,
  InputNumber,
  Select,
  Typography,
} from "antd";
import { weekdays } from "../../constants/planner-program.constants";
import type { PlannerRoutineItem } from "../../types/planner.types";
import type { TrainingProgramsController } from "../../hooks/useTrainingPrograms";
export function ProgramWorkoutFields({
  controller,
  routines,
}: {
  controller: TrainingProgramsController;
  routines: PlannerRoutineItem[];
}) {
  const { duration, form } = controller;
  return (
    <>
      <Typography.Title level={4} className="!mt-6">
        Weekly workouts
      </Typography.Title>
      <Typography.Paragraph type="secondary">
        Day 1 is the enrollment start day, not necessarily Monday.
      </Typography.Paragraph>
      <Form.List name="workouts">
        {(fields, { add, remove }) => (
          <div className="space-y-3">
            {fields.map((f) => (
              <Card
                key={f.key}
                size="small"
                title={`Entry ${f.name + 1}`}
                extra={
                  <Button danger type="text" onClick={() => remove(f.name)}>
                    Remove
                  </Button>
                }
              >
                <div className="grid grid-cols-2 gap-2">
                  <Form.Item
                    name={[f.name, "weekNumber"]}
                    label="Week"
                    rules={[{ required: true }]}
                  >
                    <InputNumber min={1} max={duration} precision={0} />
                  </Form.Item>
                  <Form.Item
                    name={[f.name, "weekday"]}
                    label="Day"
                    rules={[{ required: true }]}
                  >
                    <Select options={weekdays} />
                  </Form.Item>
                </div>
                <Form.Item
                  name={[f.name, "type"]}
                  label="Type"
                  rules={[{ required: true }]}
                >
                  <Select
                    options={[
                      { value: "WORKOUT", label: "Workout" },
                      { value: "REST_DAY", label: "Rest day" },
                    ]}
                  />
                </Form.Item>
                <Form.Item noStyle shouldUpdate>
                  {() =>
                    form.getFieldValue(["workouts", f.name, "type"]) ===
                    "WORKOUT" ? (
                      <>
                        <Form.Item
                          name={[f.name, "routineId"]}
                          label="Routine"
                          rules={[{ required: true }]}
                        >
                          <Select
                            showSearch
                            optionFilterProp="label"
                            options={routines.map((r) => ({
                              value: r.id,
                              label: r.name,
                            }))}
                          />
                        </Form.Item>
                        <div className="grid grid-cols-2 gap-2">
                          <Form.Item
                            name={[f.name, "scheduledTime"]}
                            label="Time (HH:mm)"
                            rules={[{ pattern: /^([01]\d|2[0-3]):[0-5]\d$/ }]}
                          >
                            <Input placeholder="09:00" />
                          </Form.Item>
                          <Form.Item
                            name={[f.name, "estimatedDurationMinutes"]}
                            label="Minutes"
                          >
                            <InputNumber min={1} max={720} precision={0} />
                          </Form.Item>
                        </div>
                        <Form.Item
                          name={[f.name, "reminderMinutes"]}
                          label="Reminders"
                        >
                          <Select
                            mode="multiple"
                            maxCount={5}
                            options={[
                              0, 5, 10, 15, 30, 60, 120, 1440, 10080,
                            ].map((value) => ({
                              value,
                              label: `${value} min before`,
                            }))}
                          />
                        </Form.Item>
                      </>
                    ) : null
                  }
                </Form.Item>
              </Card>
            ))}
            <Button
              block
              type="dashed"
              disabled={fields.length >= 500}
              onClick={() =>
                add({ type: "WORKOUT", weekNumber: 1, weekday: 1 })
              }
            >
              + Add workout or rest day
            </Button>
          </div>
        )}
      </Form.List>
    </>
  );
}
