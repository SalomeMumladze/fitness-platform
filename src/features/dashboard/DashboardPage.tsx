import { Button, Popconfirm } from "antd";
import { LogoutOutlined } from "@ant-design/icons";

import { useLogout } from "../auth/hooks/useLogout";

export const DashboardPage = () => {
  const { logout, isLoading } = useLogout();

  return (
    <Popconfirm
      title="Log out"
      description="Are you sure you want to log out?"
      onConfirm={logout}
      okText="Log out"
      cancelText="Cancel"
      okButtonProps={{
        danger: true,
        loading: isLoading,
      }}
    >
      <Button type="text" danger icon={<LogoutOutlined />} loading={isLoading}>
        Log out
      </Button>
    </Popconfirm>
  );
};
