import type { MenuProps } from "antd";

import { DashboardOutlined } from "@ant-design/icons";

import { PATHS } from "@/router/path";

export const navigationItems: MenuProps["items"] = [
  {
    key: PATHS.APP.DASHBOARD,
    icon: <DashboardOutlined />,
    label: "Dashboard",
  },
  {
    type: "divider",
  },
];
