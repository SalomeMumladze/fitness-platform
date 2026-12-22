import { Button, Card, Typography } from "antd";
import { useNavigate } from "react-router-dom";
import { NotificationList } from "../components/NotificationList";

export function NotificationsPage() {
  const navigate = useNavigate();

  return (
    <div className="max-w-4xl mx-auto flex flex-col gap-4">
      <div className="flex justify-between items-center">
        <Typography.Title level={2}>Notifications</Typography.Title>
        <Button onClick={() => navigate("/notifications/settings")}>
          Settings
        </Button>
      </div>
      <Card>
        <NotificationList />
      </Card>
    </div>
  );
}
