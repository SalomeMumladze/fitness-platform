import { useState } from "react";
import { Badge, Button, Popover, theme } from "antd";
import { Bell } from "lucide-react";

import { NotificationCenter } from "./NotificationCenter";
import { useNotifications } from "../hooks/useNotifications";

export const NotificationButton = () => {
  const { token } = theme.useToken();

  const [open, setOpen] = useState(false);

  const { notificationCount } = useNotifications();

  return (
    <Popover
      trigger={[]}
      placement="bottomRight"
      open={open}
      arrow={false}
      destroyOnHidden
      autoAdjustOverflow
      styles={{
        container: {
          padding: 0,
          borderRadius: token.borderRadiusLG,
        },
      }}
      content={<NotificationCenter onClose={() => setOpen(false)} />}
    >
      <Button
        type="text"
        shape="circle"
        size="large"
        onClick={(event) => {
          event.stopPropagation();
          setOpen((previous) => !previous);
        }}
        aria-label={`Notifications (${notificationCount})`}
        aria-expanded={open}
        style={{
          backgroundColor: open ? token.colorPrimaryBg : undefined,
          color: open ? token.colorPrimary : token.colorText,
        }}
        icon={
          <Badge
            count={notificationCount}
            overflowCount={99}
            size="small"
            offset={[1, 0]}
          >
            <Bell size={21} strokeWidth={1.8} />
          </Badge>
        }
      />
    </Popover>
  );
};
