import type React from "react";
import type { ResponsiveValue } from "../../utiles";

export const spinner_sizes = ["xs", "sm", "md", "lg", "xl"] as const;

export type SpinnerSize = (typeof spinner_sizes)[number];

export const spinner_colors = [
  "primary",
  "secondary",
  "success",
  "warning",
  "danger",
  "info",
] as const;

export type SpinnerColor = (typeof spinner_colors)[number];

export type SpinnerSpeed = "slow" | "normal" | "fast";
export const spinner_variants = [
  "border",
  "dual-ring",
  "ring",
  "dots",
  "bars",
  "grow",
  "pulse",
  "orbit",
] as const;

export type SpinnerVariant = (typeof spinner_variants)[number];

export interface SpinnerProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: ResponsiveValue<SpinnerSize>;

  color?: SpinnerColor;

  variant?: SpinnerVariant;

  thickness?: number;

  speed?: SpinnerSpeed;

  loading?: boolean;

  label?: React.ReactNode;

  center?: boolean;

  overlay?: boolean;

  fullScreen?: boolean;
}
