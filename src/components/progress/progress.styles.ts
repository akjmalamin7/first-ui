import type { colorMap } from "../../utiles/map.types";
import type { ProgressStatus, ProgressVariant } from "./progress.types";

export const progress_variant_map: Record<ProgressVariant, string> = {
  solid: "",

  soft: "opacity-80",

  outline: "border bg-transparent",

  gradient: "bg-gradient-to-r",
};

export const progress_track_map: Record<ProgressVariant, string> = {
  solid: "bg-slate-200",

  soft: "bg-slate-100",

  outline: "border border-slate-300",

  gradient: "bg-slate-200",
};

export const progress_status_color: Record<
  ProgressStatus,
  keyof typeof colorMap
> = {
  default: "primary",

  success: "success",

  warning: "warning",

  danger: "danger",
};

export const progress_animation_map = {
  normal: "transition-all ease-out",

  animated: "transition-all duration-500 ease-in-out",

  indeterminate: "fastui-progress-indeterminate",

  striped: "fastui-progress-striped",
};
