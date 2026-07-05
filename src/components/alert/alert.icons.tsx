/* eslint-disable react-refresh/only-export-components */
import React from "react";
import type { AlertStatus } from "./alert.types";

export const alert_icon_map: Record<AlertStatus, React.ReactNode> = {
  primary: "🔷",
  secondary: "⚪",
  success: "✅",
  warning: "⚠️",
  danger: "❌",
  info: "ℹ️",
};

export function DefaultLoader() {
  return (
    <span
      className="
        inline-block
        h-4
        w-4
        animate-spin
        rounded-full
        border-2
        border-current
        border-t-transparent
      "
    />
  );
}
