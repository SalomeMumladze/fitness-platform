import { useState } from "react";

import { Avatar, Button, Divider, Menu, Popover, Typography } from "antd";

import {
  UserOutlined,
  SettingOutlined,
  LogoutOutlined,
} from "@ant-design/icons";

import { useNavigate } from "react-router-dom";

import { useAppSelector } from "@/app/hooks";
import { useLogout } from "@/features/auth/hooks/useLogout";
import { PATHS } from "@/router/path";

const { Text } = Typography;

export function UserMenu() {
  const [open, setOpen] = useState(false);

  const navigate = useNavigate();
  const user = useAppSelector((state) => state.auth.user);

  const { logout, isLoading } = useLogout();

  const fullName = [user?.firstName, user?.lastName].filter(Boolean).join(" ");

  return (
    <Popover
      trigger="click"
      placement="bottomRight"
      open={open}
      onOpenChange={setOpen}
      content={
        <div style={{ width: 240 }}>
          <div style={{ padding: 12 }}>
            <Text strong>{fullName}</Text>

            <div>
              <Text type="secondary">{user?.email}</Text>
            </div>
          </div>

          <Divider style={{ margin: "4px 0" }} />

          <Menu
            selectable={false}
            style={{ borderInlineEnd: 0 }}
            items={[
              {
                key: PATHS.APP.PROFILE,
                icon: <UserOutlined />,
                label: "My Profile",
              },
              {
                key: PATHS.APP.SETTINGS,
                icon: <SettingOutlined />,
                label: "Settings",
              },
            ]}
            onClick={({ key }) => {
              setOpen(false);
              navigate(key);
            }}
          />

          <Divider style={{ margin: "4px 0" }} />

          <Button
            block
            danger
            type="text"
            icon={<LogoutOutlined />}
            loading={isLoading}
            onClick={logout}
          >
            Sign Out
          </Button>
        </div>
      }
    >
      <Button
        type="text"
        aria-label="Open user menu"
        aria-expanded={open}
        style={{ height: 44, padding: 4 }}
      >
        <Avatar size={36} src={user?.avatarUrl} icon={<UserOutlined />} />
      </Button>
    </Popover>
  );
}
