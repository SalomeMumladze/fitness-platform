import type { MenuProps } from "antd";

import { DashboardOutlined, SettingOutlined } from "@ant-design/icons";

import { PATHS } from "@/router/path";

export const navigationItems: MenuProps["items"] = [
  {
    key: PATHS.APP.DASHBOARD,
    icon: <DashboardOutlined />,
    label: "Dashboard",
  },
  {
    key: PATHS.APP.SETTINGS,
    label: "Settings",
    icon: <SettingOutlined />,
  },
  {
    type: "divider",
  },
];
