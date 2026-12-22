import { Alert, App, Card, Skeleton, Switch, Typography } from "antd";
import {
  useGetNotificationPreferencesQuery,
  useUpdateNotificationPreferenceMutation,
} from "../api/notificationsApi";

export function NotificationSettingsPage() {
  const { data, isLoading, isError } = useGetNotificationPreferencesQuery();
  const [update, { isLoading: busy }] =
    useUpdateNotificationPreferenceMutation();
  const { message } = App.useApp();
  return (
    <div className="max-w-3xl mx-auto">
      <Typography.Title level={2}>Notification settings</Typography.Title>
      <Typography.Paragraph type="secondary">
        Choose which in-app notifications you receive. Security and system
        messages are required.
      </Typography.Paragraph>
      <Card>
        {isLoading ? (
          <Skeleton active />
        ) : isError ? (
          <Alert type="error" title="Could not load settings" />
        ) : (
          data?.map((p) => (
            <div
              key={p.category}
              className="flex justify-between items-center gap-4 py-3 border-b border-gray-200"
            >
              <div>
                <strong>{p.category}</strong>
                {p.required && <div>Required</div>}
              </div>
              <Switch
                aria-label={p.category}
                checked={p.inAppEnabled}
                disabled={p.required || busy}
                onChange={(inAppEnabled) =>
                  void update({ category: p.category, inAppEnabled })
                    .unwrap()
                    .catch(() => message.error("Could not save preference"))
                }
              />
            </div>
          ))
        )}
      </Card>
    </div>
  );
}
