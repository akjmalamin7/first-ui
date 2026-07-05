import type { ResponsiveValue } from "../../utiles";

export const badge_variants = ["soft", "solid", "outline", "subtle"] as const;

export type BadgeVariant = (typeof badge_variants)[number];

export const badge_status = [
  "primary",
  "secondary",
  "success",
  "warning",
  "danger",
  "info",
] as const;

export type BadgeStatus = (typeof badge_status)[number];

export const badge_sizes = ["xs", "sm", "md", "lg"] as const;

export type BadgeSize = (typeof badge_sizes)[number];

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;

  /**
   * Semantic status
   */
  status?: BadgeStatus;

  /**
   * Override status color
   */
  color?: BadgeStatus;

  /**
   * Responsive size
   */
  size?: ResponsiveValue<BadgeSize>;

  /**
   * Responsive radius
   */
  radius?: ResponsiveValue<0 | 1 | 2 | 3 | 4 | 5 | 6 | 8 | 10 | "full">;

  /**
   * Notification count
   */
  count?: number;

  /**
   * Maximum count
   */
  max?: number;

  /**
   * Show 0
   */
  showZero?: boolean;

  /**
   * Dot indicator
   */
  dot?: boolean;

  /**
   * Pulse animation
   */
  pulse?: boolean;

  /**
   * Loading
   */
  loading?: boolean;

  loader?: React.ReactNode;

  leftSection?: React.ReactNode;

  rightSection?: React.ReactNode;

  removable?: boolean;

  onRemove?: () => void;

  clickable?: boolean;

  disabled?: boolean;

  bordered?: boolean;

  shadow?: "none" | "sm" | "md" | "lg" | "xl";

  uppercase?: boolean;

  truncate?: boolean;

  fullWidth?: boolean;
}
