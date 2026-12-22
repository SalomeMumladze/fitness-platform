import { Badge, Button, Divider, Tooltip, Typography, theme } from "antd";

import { Settings, ArrowRight, X } from "lucide-react";

import { useNavigate } from "react-router-dom";

import { useAppSelector } from "@/app/hooks";

import { useNotifications } from "../hooks/useNotifications";

import { NotificationList } from "./NotificationList";
import { ActiveWorkoutNotification } from "./ActiveWorkoutNotification";

interface NotificationCenterProps {
  onClose: () => void;
}

export const NotificationCenter = ({ onClose }: NotificationCenterProps) => {
  const { token } = theme.useToken();

  const navigate = useNavigate();

  const language = useAppSelector((state) => state.language.language);

  const { activeWorkout, notificationCount } = useNotifications();

  const tr = (en: string, ka: string) => (language === "KA" ? ka : en);

  const handleNavigate = (path: string) => {
    onClose();
    navigate(path);
  };

  return (
    <div
      className="flex flex-col"
      style={{
        width: "min(420px, calc(100vw - 32px))",
        backgroundColor: token.colorBgElevated,
        borderRadius: token.borderRadiusLG,
        overflow: "hidden",
      }}
    >
      {/* Header */}

      <div className="flex items-center justify-between gap-3 px-4 py-4">
        <div className="flex min-w-0 flex-col gap-1">
          <div className="flex items-center gap-2">
            <Typography.Title level={4} className="!m-0">
              {tr("Notifications", "შეტყობინებები")}
            </Typography.Title>

            <Badge
              count={notificationCount}
              overflowCount={99}
              style={{
                backgroundColor: token.colorPrimary,
              }}
            />
          </div>

          <Typography.Text type="secondary" className="!text-xs">
            {tr(
              "Stay updated with your activity",
              "მიიღე ინფორმაცია შენი აქტივობის შესახებ",
            )}
          </Typography.Text>
        </div>

        <div className="flex shrink-0 items-center gap-1">
          <Tooltip
            title={tr("Notification settings", "შეტყობინებების პარამეტრები")}
          >
            <Button
              type="text"
              shape="circle"
              icon={<Settings size={19} />}
              onClick={() => handleNavigate("/notifications/settings")}
              aria-label={tr("Settings", "პარამეტრები")}
            />
          </Tooltip>

          <Button
            type="text"
            shape="circle"
            icon={<X size={19} />}
            onClick={onClose}
            aria-label={tr("Close", "დახურვა")}
          />
        </div>
      </div>

      <Divider className="!m-0" />

      {/* Body */}

      <div
        className="flex min-h-0 flex-col gap-4 p-4"
        style={{
          maxHeight: "65dvh",
          overflowY: "auto",
          scrollbarWidth: "thin",
        }}
      >
        {/* Active workout */}

        {activeWorkout && (
          <div className="flex flex-col gap-2">
            <Typography.Text
              type="secondary"
              className="!text-xs font-medium uppercase tracking-wide"
            >
              {tr("Ongoing activity", "მიმდინარე აქტივობა")}
            </Typography.Text>

            <ActiveWorkoutNotification
              session={activeWorkout}
              onContinue={() => handleNavigate("/workouts/active")}
            />

            <Divider className="!my-1" />
          </div>
        )}

        {/* Notifications */}

        <NotificationList compact onNavigate={onClose} />
      </div>

      {/* Footer */}

      <Divider className="!m-0" />

      <div className="p-3">
        <Button
          block
          type="text"
          size="large"
          onClick={() => handleNavigate("/notifications")}
          style={{
            color: token.colorPrimary,
            fontWeight: 500,
          }}
        >
          <span className="flex items-center justify-center gap-2">
            {tr("View all notifications", "ყველა შეტყობინების ნახვა")}

            <ArrowRight size={16} />
          </span>
        </Button>
      </div>
    </div>
  );
};
