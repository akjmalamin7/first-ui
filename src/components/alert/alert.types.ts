export const alert_status = [
  "primary",
  "secondary",
  "success",
  "warning",
  "danger",
  "info",
] as const;

export type AlertStatus = (typeof alert_status)[number];

export const alert_variants = [
  "soft",
  "solid",
  "outline",
  "subtle",
  "left-accent",
] as const;

export type AlertVariant = (typeof alert_variants)[number];

export const alert_sizes = ["sm", "md", "lg"] as const;

export type AlertSize = (typeof alert_sizes)[number];
