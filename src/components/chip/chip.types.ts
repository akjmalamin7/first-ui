import type React from "react";
import type { ResponsiveValue } from "../../utiles";

export const chip_variants = ["solid", "soft", "outline", "subtle"] as const;

export type ChipVariant = (typeof chip_variants)[number];

export const chip_status = [
  "primary",
  "secondary",
  "success",
  "warning",
  "danger",
  "info",
] as const;
export const chip_colors = [
  "primary",
  "secondary",
  "success",
  "warning",
  "danger",
  "info",
] as const;

export type ChipColor = (typeof chip_colors)[number];
export type ChipStatus = (typeof chip_status)[number];

export const chip_sizes = ["xs", "sm", "md", "lg"] as const;

export type ChipSize = (typeof chip_sizes)[number];

export type ChipRadius = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 8 | 10 | "full";

export type ChipShadow = "none" | "sm" | "md" | "lg" | "xl";
export interface ChipProps extends Omit<
  React.HTMLAttributes<HTMLDivElement>,
  "color" | "onSelect"
> {
  variant?: ChipVariant;

  color?: ChipColor;

  size?: ResponsiveValue<ChipSize>;

  radius?: ResponsiveValue<ChipRadius>;

  shadow?: ChipShadow;

  bordered?: boolean;

  disabled?: boolean;

  clickable?: boolean;

  selectable?: boolean;

  selected?: boolean;

  loading?: boolean;

  loader?: React.ReactNode;

  removable?: boolean;

  leftSection?: React.ReactNode;

  rightSection?: React.ReactNode;

  fullWidth?: boolean;

  truncate?: boolean;

  uppercase?: boolean;

  onSelect?(selected: boolean): void;

  onRemove?(): void;
}
