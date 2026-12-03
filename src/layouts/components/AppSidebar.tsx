import { Button, Layout, Tooltip } from "antd";

import { MenuFoldOutlined, MenuUnfoldOutlined } from "@ant-design/icons";

import { AppLogo } from "./AppLogo";
import { NavigationMenu } from "./NavigationMenu";

import styles from "@/layouts/AppLayout/AppLayout.module.css";

const { Sider } = Layout;

interface AppSidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

export function AppSidebar({ collapsed, onToggle }: AppSidebarProps) {
  return (
    <Sider
      theme="light"
      width={250}
      collapsedWidth={80}
      collapsible
      collapsed={collapsed}
      trigger={null}
      className={styles.sidebar}
    >
      <div className={styles.sidebarInner}>
        <div className={styles.sidebarLogo} data-collapsed={collapsed}>
          <AppLogo collapsed={collapsed} />
        </div>

        <nav className={styles.sidebarNavigation}>
          <NavigationMenu collapsed={collapsed} />
        </nav>

        <div className={styles.sidebarFooter}>
          <Tooltip
            placement="right"
            title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            <Button
              block
              type="text"
              size="large"
              className={styles.collapseButton}
              aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
              aria-expanded={!collapsed}
              onClick={onToggle}
              icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
            >
              {!collapsed && "Collapse"}
            </Button>
          </Tooltip>
        </div>
      </div>
    </Sider>
  );
}
