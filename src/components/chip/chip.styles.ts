import type {
  ChipRadius,
  ChipShadow,
  ChipSize,
  ChipStatus,
  ChipVariant,
} from "./chip.types";

export const chip_style_map: Record<ChipVariant, Record<ChipStatus, string>> = {
  soft: {
    primary: "bg-indigo-50 text-indigo-700",
    secondary: "bg-slate-100 text-slate-700",
    success: "bg-emerald-50 text-emerald-700",
    warning: "bg-amber-50 text-amber-700",
    danger: "bg-rose-50 text-rose-700",
    info: "bg-sky-50 text-sky-700",
  },

  solid: {
    primary: "bg-indigo-600 text-white",
    secondary: "bg-slate-700 text-white",
    success: "bg-emerald-600 text-white",
    warning: "bg-amber-500 text-black",
    danger: "bg-rose-600 text-white",
    info: "bg-sky-600 text-white",
  },

  outline: {
    primary: "border border-indigo-500 text-indigo-700",
    secondary: "border border-slate-400 text-slate-700",
    success: "border border-emerald-500 text-emerald-700",
    warning: "border border-amber-500 text-amber-700",
    danger: "border border-rose-500 text-rose-700",
    info: "border border-sky-500 text-sky-700",
  },

  subtle: {
    primary: "bg-indigo-100 text-indigo-900",
    secondary: "bg-slate-200 text-slate-900",
    success: "bg-emerald-100 text-emerald-900",
    warning: "bg-amber-100 text-amber-900",
    danger: "bg-rose-100 text-rose-900",
    info: "bg-sky-100 text-sky-900",
  },
};

export const chip_size_map: Record<ChipSize, string> = {
  xs: "text-[10px] px-2 py-0.5 gap-1",
  sm: "text-xs px-2.5 py-1 gap-1.5",
  md: "text-sm px-3 py-1.5 gap-2",
  lg: "text-base px-4 py-2 gap-2.5",
};

export const chip_radius_map: Record<ChipRadius, string> = {
  0: "rounded-none",
  1: "rounded-sm",
  2: "rounded",
  3: "rounded-md",
  4: "rounded-lg",
  5: "rounded-xl",
  6: "rounded-2xl",
  8: "rounded-3xl",
  10: "rounded-[2rem]",
  full: "rounded-full",
};

export const chip_shadow_map: Record<ChipShadow, string> = {
  none: "",
  sm: "shadow-sm",
  md: "shadow",
  lg: "shadow-lg",
  xl: "shadow-xl",
};

export const chip_border_map: Record<ChipStatus, string> = {
  primary: "border-indigo-300",
  secondary: "border-slate-300",
  success: "border-emerald-300",
  warning: "border-amber-300",
  danger: "border-rose-300",
  info: "border-sky-300",
};
