import type { ResponsiveValue } from "../../utiles";
import type {
  Border,
  FlexBasis,
  FlexOrder,
  Margin,
  MarginBottom,
  MarginLeft,
  MarginRight,
  MarginTop,
  MarginX,
  MarginY,
  Padding,
  Radius,
} from "../../utiles/map.types";

export const box_display_map = {
  block: "block",
  inline: "inline",
  "inline-block": "inline-block",
  flex: "flex",
  grid: "grid",
  hidden: "hidden",
} as const;

export type BoxDisplay = keyof typeof box_display_map;

export const box_position_map = {
  static: "static",
  relative: "relative",
  absolute: "absolute",
  fixed: "fixed",
  sticky: "sticky",
} as const;

export type BoxPosition = keyof typeof box_position_map;

export const box_overflow_map = {
  visible: "overflow-visible",
  hidden: "overflow-hidden",
  auto: "overflow-auto",
  scroll: "overflow-scroll",
} as const;

export type BoxOverflow = keyof typeof box_overflow_map;

export interface BoxProps extends React.HTMLAttributes<HTMLElement> {
  as?: React.ElementType;

  padding?: ResponsiveValue<Padding>;
  margin?: ResponsiveValue<Margin>;

  mt?: ResponsiveValue<MarginTop>;
  mb?: ResponsiveValue<MarginBottom>;
  ml?: ResponsiveValue<MarginLeft>;
  mr?: ResponsiveValue<MarginRight>;
  mx?: ResponsiveValue<MarginX>;
  my?: ResponsiveValue<MarginY>;

  radius?: ResponsiveValue<Radius>;
  border?: ResponsiveValue<Border>;

  display?: ResponsiveValue<BoxDisplay>;

  position?: ResponsiveValue<BoxPosition>;

  overflow?: ResponsiveValue<BoxOverflow>;

  width?: string;
  height?: string;

  fullWidth?: boolean;
  basis?: ResponsiveValue<FlexBasis>;
  grow?: boolean;
  shrink?: boolean;
  order?: ResponsiveValue<FlexOrder>;
}
