import { useState } from "react";
import {
  App,
  Button,
  Drawer,
  Form,
  Input,
  InputNumber,
  Select,
  Switch,
  Skeleton,
  Alert,
} from "antd";
import {
  useGetPlannerSettingsQuery,
  useUpdatePlannerSettingsMutation,
  useResetPlannerSettingsMutation,
} from "../../api/plannerExtrasApi";
import type { PlannerSettings } from "../../types/planner-advanced.types";

function SettingsForm({ settings }: { settings: PlannerSettings }) {
  const [save, s] = useUpdatePlannerSettingsMutation();
  const [reset, r] = useResetPlannerSettingsMutation();
  const { message, modal } = App.useApp();

  return (
    <Form
      layout="vertical"
      initialValues={settings}
      disabled={s.isLoading || r.isLoading}
      onFinish={async (values: PlannerSettings) => {
        try {
          await save(values).unwrap();
          message.success("Settings saved");
        } catch {
          message.error("Could not save settings");
        }
      }}
    >
      <Form.Item
        name="timezone"
        label="Timezone (IANA)"
        rules={[
          { required: true },
          {
            validator: async (_, v) => {
              try {
                new Intl.DateTimeFormat("en", { timeZone: v });
              } catch {
                throw new Error("Invalid timezone");
              }
            },
          },
        ]}
      >
        <Input placeholder="Asia/Tbilisi" />
      </Form.Item>
      <Form.Item
        name="defaultWorkoutDuration"
        label="Default duration (minutes)"
        rules={[{ required: true }]}
      >
        <InputNumber min={1} max={720} precision={0} />
      </Form.Item>
      <Form.Item name="defaultReminderMinutes" label="Default reminders">
        <Select
          mode="multiple"
          maxCount={5}
          options={[
            ...new Set([
              0,
              5,
              10,
              15,
              30,
              60,
              120,
              1440,
              10080,
              ...settings.defaultReminderMinutes,
            ]),
          ].map((value) => ({ value, label: `${value} min before` }))}
        />
      </Form.Item>
      {(
        [
          "remindersEnabled",
          "showMuscleLoad",
          "showRecovery",
          "showInsights",
        ] as const
      ).map((name, i) => (
        <Form.Item
          key={name}
          name={name}
          valuePropName="checked"
          label={
            [
              "Enable reminders",
              "Show muscle load",
              "Show recovery",
              "Show insights",
            ][i]
          }
        >
          <Switch />
        </Form.Item>
      ))}
      <Button type="primary" htmlType="submit" loading={s.isLoading}>
        Save settings
      </Button>{" "}
      <Button
        danger
        onClick={() =>
          modal.confirm({
            title: "Reset planner settings?",
            onOk: () => reset().unwrap(),
          })
        }
      >
        Reset defaults
      </Button>
    </Form>
  );
}
export function PlannerSettingsDrawer() {
  const [open, setOpen] = useState(false);
  const q = useGetPlannerSettingsQuery();
  return (
    <>
      <Button onClick={() => setOpen(true)}>Settings</Button>
      <Drawer
        title="Planner settings"
        open={open}
        onClose={() => setOpen(false)}
      >
        {q.isError ? (
          <Alert
            type="error"
            title="Could not load settings"
            action={<Button onClick={() => q.refetch()}>Retry</Button>}
          />
        ) : q.data ? (
          <SettingsForm key={JSON.stringify(q.data)} settings={q.data} />
        ) : (
          <Skeleton active />
        )}
      </Drawer>
    </>
  );
}
