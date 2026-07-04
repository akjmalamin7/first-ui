import type { ResponsiveValue } from "../../utiles";
import type { Border, Padding, Radius } from "../../utiles/map.types";

export const card_shadow_map = {
  none: "shadow-none",
  sm: "shadow-sm",
  md: "shadow-md",
  lg: "shadow-lg",
  xl: "shadow-xl",
  "2xl": "shadow-2xl",
} as const;

export type CardShadow = keyof typeof card_shadow_map;

export const card_background_map = {
  white: "bg-white",
  slate: "bg-slate-100",
  gray: "bg-gray-100",
  zinc: "bg-zinc-100",
  neutral: "bg-neutral-100",
  transparent: "bg-transparent",
} as const;

export type CardBackground = keyof typeof card_background_map;

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  as?: React.ElementType;

  shadow?: ResponsiveValue<CardShadow>;

  background?: CardBackground;

  padding?: ResponsiveValue<Padding>;

  radius?: ResponsiveValue<Radius>;

  border?: ResponsiveValue<Border>;

  fullWidth?: boolean;

  hover?: boolean;
}
