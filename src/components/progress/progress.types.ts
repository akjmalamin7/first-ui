import type React from "react";
import type { ResponsiveValue } from "../../utiles";

import type { Color, Height, Radius } from "../../utiles/map.types";

export const progress_variants = [
  "solid",
  "soft",
  "outline",
  "gradient",
] as const;

export type ProgressVariant = (typeof progress_variants)[number];

export const progress_label_positions = [
  "inside",
  "outside",
  "top",
  "bottom",
] as const;

export type ProgressLabelPosition = (typeof progress_label_positions)[number];

export const progress_status = [
  "default",
  "success",
  "warning",
  "danger",
] as const;

export type ProgressStatus = (typeof progress_status)[number];

export interface ProgressSection {
  value: number;

  color?: Color;

  label?: React.ReactNode;
}

export interface ProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  value?: number;

  min?: number;

  max?: number;

  color?: Color;

  variant?: ProgressVariant;

  status?: ProgressStatus;

  size?: ResponsiveValue<Height>;

  radius?: ResponsiveValue<Radius>;

  striped?: boolean;

  animated?: boolean;

  rounded?: boolean;

  indeterminate?: boolean;

  loading?: boolean;

  vertical?: boolean;

  showValue?: boolean;

  label?: React.ReactNode;

  labelPosition?: ProgressLabelPosition;

  formatter?: (value: number, percentage: number) => React.ReactNode;

  sections?: ProgressSection[];

  duration?: number;
}
