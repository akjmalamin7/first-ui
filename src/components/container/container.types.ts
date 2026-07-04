import type { ResponsiveValue } from "../../utiles";
import type { Padding } from "../../utiles/map.types";

export const container_size_map = {
  xs: "max-w-screen-xs",
  sm: "max-w-screen-sm",
  md: "max-w-screen-md",
  lg: "max-w-screen-lg",
  xl: "max-w-screen-xl",
  "2xl": "max-w-screen-2xl",
  full: "max-w-full",
} as const;

export type ContainerSize = keyof typeof container_size_map;

export interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  as?: React.ElementType;
  size?: ResponsiveValue<ContainerSize>;
  padding?: ResponsiveValue<Padding>;
  fluid?: boolean;
}
