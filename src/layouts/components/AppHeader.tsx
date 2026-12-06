import { Button, Layout } from "antd";
import { BellOutlined } from "@ant-design/icons";

import { AppLogo } from "./AppLogo";
import { MobileMenu } from "./MobileMenu";
import { UserMenu } from "./UserMenu";

import styles from "@/layouts/AppLayout/AppLayout.module.css";
import { LanguageSwitcher } from "@/features/language/components/LanguageSwitcher";

const { Header } = Layout;

interface AppHeaderProps {
  isMobile: boolean;
}

export function AppHeader({ isMobile }: AppHeaderProps) {
  return (
    <Header className={styles.header}>
      <div className={styles.headerLeft}>
        {isMobile ? (
          <>
            <MobileMenu />
            <AppLogo />
          </>
        ) : (
          <span className={styles.headerTitle}>My Workspace</span>
        )}
      </div>
      <LanguageSwitcher />

      <div className={styles.headerRight}>
        <Button
          type="text"
          size="large"
          icon={<BellOutlined />}
          aria-label="Notifications"
          disabled
        />

        <UserMenu />
      </div>
    </Header>
  );
}
