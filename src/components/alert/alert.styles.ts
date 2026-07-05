import type { AlertSize, AlertStatus, AlertVariant } from "./alert.types";

export const alert_style_map: Record<
  AlertVariant,
  Record<AlertStatus, string>
> = {
  soft: {
    primary: "bg-indigo-50 text-indigo-800",
    secondary: "bg-slate-100 text-slate-800",
    success: "bg-emerald-50 text-emerald-800",
    warning: "bg-amber-50 text-amber-800",
    danger: "bg-rose-50 text-rose-800",
    info: "bg-sky-50 text-sky-800",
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

  "left-accent": {
    primary: "border-l-4 border-indigo-600 bg-indigo-50 text-indigo-900",
    secondary: "border-l-4 border-slate-600 bg-slate-50 text-slate-900",
    success: "border-l-4 border-emerald-600 bg-emerald-50 text-emerald-900",
    warning: "border-l-4 border-amber-500 bg-amber-50 text-amber-900",
    danger: "border-l-4 border-rose-600 bg-rose-50 text-rose-900",
    info: "border-l-4 border-sky-600 bg-sky-50 text-sky-900",
  },
};

export const alert_border_map: Record<AlertStatus, string> = {
  primary: "border-indigo-300",
  secondary: "border-slate-300",
  success: "border-emerald-300",
  warning: "border-amber-300",
  danger: "border-rose-300",
  info: "border-sky-300",
};

export const alert_size_map: Record<
  AlertSize,
  {
    wrapper: string;
    title: string;
    body: string;
    icon: string;
    close: string;
  }
> = {
  sm: {
    wrapper: "gap-2 p-3",
    title: "text-sm",
    body: "text-xs",
    icon: "text-base",
    close: "text-sm",
  },

  md: {
    wrapper: "gap-3 p-4",
    title: "text-base",
    body: "text-sm",
    icon: "text-lg",
    close: "text-base",
  },

  lg: {
    wrapper: "gap-4 p-5",
    title: "text-lg",
    body: "text-base",
    icon: "text-xl",
    close: "text-lg",
  },
};
