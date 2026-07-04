export const text_size_map = {
  xs: "text-xs",
  sm: "text-sm",
  md: "text-base",
  lg: "text-lg",
  xl: "text-xl",
  "2xl": "text-2xl",
  "3xl": "text-3xl",
} as const;

export type TextSize = keyof typeof text_size_map;

export const text_weight_map = {
  thin: "font-thin",
  light: "font-light",
  normal: "font-normal",
  medium: "font-medium",
  semibold: "font-semibold",
  bold: "font-bold",
  extrabold: "font-extrabold",
  black: "font-black",
} as const;

export type TextWeight = keyof typeof text_weight_map;

export const text_align_map = {
  left: "text-left",
  center: "text-center",
  right: "text-right",
  justify: "text-justify",
} as const;

export type TextAlign = keyof typeof text_align_map;

export const text_color_map = {
  primary: "text-indigo-600",
  secondary: "text-slate-600",
  success: "text-emerald-600",
  info: "text-sky-500",
  warning: "text-amber-500",
  danger: "text-rose-600",
  white: "text-white",
  blue: "text-blue-600",
} as const;

export type TextColor = keyof typeof text_color_map;
export const text_transform_map = {
  uppercase: "uppercase",
  lowercase: "lowercase",
  capitalize: "capitalize",
  normal: "normal-case",
} as const;

export type TextTransform = keyof typeof text_transform_map;

export const text_tracking_map = {
  tighter: "tracking-tighter",
  tight: "tracking-tight",
  normal: "tracking-normal",
  wide: "tracking-wide",
  wider: "tracking-wider",
  widest: "tracking-widest",
} as const;

export type TextTracking = keyof typeof text_tracking_map;

export const text_leading_map = {
  none: "leading-none",
  tight: "leading-tight",
  snug: "leading-snug",
  normal: "leading-normal",
  relaxed: "leading-relaxed",
  loose: "leading-loose",
} as const;

export type TextLeading = keyof typeof text_leading_map;

export const text_select_map = {
  none: "select-none",
  text: "select-text",
  all: "select-all",
  auto: "select-auto",
} as const;

export type TextSelect = keyof typeof text_select_map;
export interface TextGradient {
  from: string;
  to: string;
  via?: string;
  direction?: "r" | "l" | "t" | "b" | "tr" | "tl" | "br" | "bl";
}
export const gradientColorMap = {
  primary: "from-indigo-600",
  secondary: "from-slate-600",
  success: "from-emerald-600",
  info: "from-sky-500",
  warning: "from-amber-500",
  danger: "from-rose-600",
  blue: "from-blue-600",
};
