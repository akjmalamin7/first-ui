export const button_size_map = {
  xs: "text-xs gap-1",
  sm: "text-sm gap-1.5",
  md: "text-base gap-2",
  lg: "text-lg gap-2",
  xl: "text-xl gap-2",
} as const;

export type ButtonSize = keyof typeof button_size_map;

export type ButtonVariant = "solid" | "fill" | "outline" | "plain" | "link";

export type ButtonColor =
  | "primary"
  | "secondary"
  | "success"
  | "info"
  | "warning"
  | "danger"
  | "white"
  | "blue";

export const button_variants = {
  fill: {
    primary: "bg-indigo-600 text-white hover:bg-indigo-700",
    secondary: "bg-slate-600 text-white hover:bg-slate-700",
    success: "bg-emerald-600 text-white hover:bg-emerald-700",
    info: "bg-sky-500 text-white hover:bg-sky-600",
    warning: "bg-amber-500 text-black hover:bg-amber-600",
    danger: "bg-rose-600 text-white hover:bg-rose-700",
    white: "bg-white text-slate-900 hover:bg-slate-100 border border-slate-200",
    blue: "bg-blue-600 text-white hover:bg-blue-700",
  },

  solid: {
    primary: "bg-indigo-900 text-indigo-100 hover:bg-indigo-950",
    secondary: "bg-slate-800 text-slate-100 hover:bg-slate-900",
    success: "bg-emerald-900 text-emerald-100 hover:bg-emerald-950",
    info: "bg-sky-900 text-sky-100 hover:bg-sky-950",
    warning: "bg-amber-900 text-amber-100 hover:bg-amber-950",
    danger: "bg-rose-900 text-rose-100 hover:bg-rose-950",
    white: "bg-slate-100 text-slate-900 hover:bg-slate-200",
    blue: "bg-blue-900 text-blue-100 hover:bg-blue-950",
  },

  outline: {
    primary: "border border-indigo-600 text-indigo-600 hover:bg-indigo-50",
    secondary: "border border-slate-600 text-slate-600 hover:bg-slate-50",
    success: "border border-emerald-600 text-emerald-600 hover:bg-emerald-50",
    info: "border border-sky-500 text-sky-500 hover:bg-sky-50",
    warning: "border border-amber-500 text-amber-600 hover:bg-amber-50",
    danger: "border border-rose-600 text-rose-600 hover:bg-rose-50",
    white: "border border-slate-300 text-slate-700 hover:bg-slate-50",
    blue: "border border-blue-600 text-blue-600 hover:bg-blue-50",
  },

  plain: {
    primary: "text-indigo-600 hover:bg-indigo-50",
    secondary: "text-slate-600 hover:bg-slate-100",
    success: "text-emerald-600 hover:bg-emerald-50",
    info: "text-sky-500 hover:bg-sky-50",
    warning: "text-amber-600 hover:bg-amber-50",
    danger: "text-rose-600 hover:bg-rose-50",
    white: "text-slate-500 hover:bg-slate-100",
    blue: "text-blue-600 hover:bg-blue-50",
  },

  link: {
    primary: "text-indigo-600 underline-offset-4 hover:underline p-0",
    secondary: "text-slate-600 underline-offset-4 hover:underline p-0",
    success: "text-emerald-600 underline-offset-4 hover:underline p-0",
    info: "text-sky-500 underline-offset-4 hover:underline p-0",
    warning: "text-amber-600 underline-offset-4 hover:underline p-0",
    danger: "text-rose-600 underline-offset-4 hover:underline p-0",
    white: "text-slate-800 underline-offset-4 hover:underline p-0",
    blue: "text-blue-600 underline-offset-4 hover:underline p-0",
  },
} as const;
