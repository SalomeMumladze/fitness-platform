import { NotificationProvider } from "@/features/notifications/providers/NotificationProvider";
import { useState } from "react";
import { Grid, Layout } from "antd";
import { Outlet } from "react-router-dom";

import { AppHeader } from "@/layouts/components/AppHeader";
import { AppSidebar } from "@/layouts/components/AppSidebar";

import styles from "./AppLayout.module.css";

const { Content } = Layout;
const { useBreakpoint } = Grid;

export function AppLayout() {
  const screens = useBreakpoint();

  const [collapsed, setCollapsed] = useState(false);

  const isMobile = !screens.lg;

  const toggleSidebar = () => {
    setCollapsed((previous) => !previous);
  };

  return (
    <NotificationProvider>
    <Layout className={styles.root}>
      {!isMobile && (
        <AppSidebar collapsed={collapsed} onToggle={toggleSidebar} />
      )}

      <Layout className={styles.main}>
        <AppHeader isMobile={isMobile} />

        <Content className={styles.content}>
          <Outlet />
        </Content>
      </Layout>
    </Layout>
    </NotificationProvider>
  );
}