import type { SpinnerColor, SpinnerSize, SpinnerSpeed } from "./spinner.types";

export const spinner_size_map: Record<SpinnerSize, string> = {
  xs: "h-3 w-3",
  sm: "h-4 w-4",
  md: "h-6 w-6",
  lg: "h-8 w-8",
  xl: "h-12 w-12",
};

export const spinner_color_map: Record<SpinnerColor, string> = {
  primary: "text-indigo-600",
  secondary: "text-slate-600",
  success: "text-emerald-600",
  warning: "text-amber-500",
  danger: "text-rose-600",
  info: "text-sky-600",
};

export const spinner_speed_map: Record<SpinnerSpeed, string> = {
  slow: "animate-[spin_1.5s_linear_infinite]",
  normal: "animate-spin",
  fast: "animate-[spin_.5s_linear_infinite]",
};
