import type { ThemeConfig } from "antd";

export const appTheme: ThemeConfig = {
  token: {
    // Primary
    colorPrimary: "#26428B",
    colorPrimaryHover: "#1F356F",
    colorPrimaryActive: "#192B5C",
    colorPrimaryBg: "#E9EDF8",

    // Success
    colorSuccess: "#1F9D6B",
    colorSuccessHover: "#178456",
    colorSuccessText: "#146C43",
    colorSuccessBg: "#E8F6EF",

    // Error
    colorError: "#C00645",
    colorErrorHover: "#A00539",
    colorErrorText: "#C00645",
    colorErrorBg: "#FBE9EC",
    colorErrorBorder: "#E1848C",

    // Warning
    colorWarning: "#E99856",
    colorWarningHover: "#D47B35",
    colorWarningText: "#854A16",
    colorWarningBg: "#FFF1E6",

    // Info
    colorInfo: "#26658C",
    colorInfoHover: "#1D5070",
    colorInfoBg: "#E8F2F8",

    // Typography
    colorText: "#0F1939",
    colorTextSecondary: "#475569",
    colorTextPlaceholder: "#64748B",
    colorTextDisabled: "#94A3B8",

    // Background
    colorBgContainer: "#FFFFFF",
    colorBgLayout: "#F8F7F5",

    // Border
    colorBorder: "#DCE1EA",
    colorBorderSecondary: "#E9EDF2",

    borderRadius: 12,
    controlHeight: 40,
    controlHeightLG: 48,
  },

  components: {
    Input: {
      paddingBlockLG: 12,
      paddingInlineLG: 14,
    },
  },
};
