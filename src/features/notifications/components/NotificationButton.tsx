import { useState } from "react";
import { Badge, Button, Popover } from "antd";
import { Bell } from "lucide-react";
import { useNavigate } from "react-router-dom";

import { PATHS } from "@/router/path";

import { NotificationCenter } from "./NotificationCenter";
import { useNotifications } from "../hooks/useNotifications";

export const NotificationButton = () => {
  const navigate = useNavigate();

  const [open, setOpen] = useState(false);

  const { activeWorkout, notificationCount, isLoading } = useNotifications();

  const handleContinueWorkout = () => {
    setOpen(false);
    navigate(PATHS.APP.WORKOUT_ACTIVE);
  };

  return (
    <Popover
      trigger="click"
      placement="bottomRight"
      open={open}
      onOpenChange={setOpen}
      arrow={false}
      content={
        <NotificationCenter
          activeWorkout={activeWorkout}
          isLoading={isLoading}
          onContinueWorkout={handleContinueWorkout}
        />
      }
    >
      <Badge count={notificationCount} size="small">
        <Button
          type="text"
          shape="circle"
          icon={<Bell size={20} />}
          aria-label={`Notifications (${notificationCount})`}
          aria-expanded={open}
        />
      </Badge>
    </Popover>
  );
};
