import { HeartOutlined } from "@ant-design/icons";
import { Link } from "react-router-dom";

import { PATHS } from "@/router/path";

import styles from "@/layouts/AppLayout/AppLayout.module.css";

interface AppLogoProps {
  collapsed?: boolean;
}

export function AppLogo({ collapsed = false }: AppLogoProps) {
  return (
    <Link
      to={PATHS.APP.DASHBOARD}
      className={styles.logo}
      aria-label="FitTrack Pro"
    >
      <span className={styles.logoIcon}>
        <HeartOutlined />
      </span>

      {!collapsed && <span>FitTrack Pro</span>}
    </Link>
  );
}
