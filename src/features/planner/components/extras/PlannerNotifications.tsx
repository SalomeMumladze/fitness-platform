import { useState } from "react";
import {
  App,
  Badge,
  Button,
  Drawer,
  Empty,
  Alert,
  Skeleton,
  Card,
  Typography,
  Space,
} from "antd";
import { Bell } from "lucide-react";
import {
  useGetPlannerRemindersQuery,
  useMarkPlannerReminderReadMutation,
  useMarkAllPlannerRemindersReadMutation,
} from "../../api/plannerExtrasApi";
export function PlannerNotifications() {
  const [open, setOpen] = useState(false);
  const q = useGetPlannerRemindersQuery(undefined, { pollingInterval: 60000 });
  const [read, r] = useMarkPlannerReminderReadMutation();
  const [all, a] = useMarkAllPlannerRemindersReadMutation();
  const { message } = App.useApp();
  const run = async (fn: () => Promise<unknown>) => {
    try {
      await fn();
    } catch {
      message.error("Could not update notification");
    }
  };
  return (
    <>
      <Badge count={q.data?.unreadCount ?? 0}>
        <Button
          aria-label="Workout reminders"
          icon={<Bell size={18} />}
          onClick={() => setOpen(true)}
        />
      </Badge>
      <Drawer
        title="Workout reminders"
        open={open}
        onClose={() => setOpen(false)}
        extra={
          <Button
            loading={a.isLoading}
            disabled={!q.data?.unreadCount || r.isLoading}
            onClick={() => void run(() => all().unwrap())}
          >
            Mark all as read
          </Button>
        }
      >
        {q.isError ? (
          <Alert
            type="error"
            title="Could not load reminders"
            action={<Button onClick={() => q.refetch()}>Retry</Button>}
          />
        ) : !q.data ? (
          <Skeleton active />
        ) : !q.data.items.length ? (
          <Empty description="No reminders" />
        ) : (
          <Space direction="vertical" className="!w-full">
            {q.data.items.map((n) => (
              <Card size="small" key={n.id}>
                <Typography.Text strong>{n.task.title}</Typography.Text>
                <div>
                  {n.task.scheduledDate} {n.task.scheduledTime}
                </div>
                <Typography.Text type="secondary">
                  Reminder: {n.minutesBefore} minutes before workout
                </Typography.Text>
                {!n.readAt && (
                  <div>
                    <Button
                      type="link"
                      disabled={r.isLoading || a.isLoading}
                      onClick={() => void run(() => read(n.id).unwrap())}
                    >
                      Mark as read
                    </Button>
                  </div>
                )}
              </Card>
            ))}
          </Space>
        )}
      </Drawer>
    </>
  );
}
