export const divider_orientation_map = {
  horizontal: "w-full h-px",
  vertical: "h-full w-px self-stretch",
} as const;

export type DividerOrientation = keyof typeof divider_orientation_map;

export const divider_variant_map = {
  solid: "border-solid",
  dashed: "border-dashed",
  dotted: "border-dotted",
} as const;

export type DividerVariant = keyof typeof divider_variant_map;

export const divider_color_map = {
  default: "border-slate-200",
  primary: "border-indigo-500",
  secondary: "border-slate-500",
  success: "border-emerald-500",
  warning: "border-amber-500",
  danger: "border-rose-500",
} as const;

export type DividerColor = keyof typeof divider_color_map;
