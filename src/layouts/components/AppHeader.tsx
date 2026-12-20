import { Layout } from "antd";

import { AppLogo } from "./AppLogo";
import { MobileMenu } from "./MobileMenu";
import { UserMenu } from "./UserMenu";

import styles from "@/layouts/AppLayout/AppLayout.module.css";
import { LanguageSwitcher } from "@/features/language/components/LanguageSwitcher";
import { NotificationButton } from "@/features/notifications/components/NotificationButton";

import { ResumeWorkoutButton } from "@/features/workouts/components/session/ResumeWorkoutButton";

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

      <div className={styles.headerRight}>
        <LanguageSwitcher />
        <ResumeWorkoutButton />
        <NotificationButton />
        <UserMenu />
      </div>
    </Header>
  );
}
