import type React from "react";
import type { ResponsiveValue } from "../../utiles";
import type { Radius } from "../../utiles/map.types";

export const skeleton_animations = ["wave", "pulse", "shine", "none"] as const;

export type SkeletonAnimation = (typeof skeleton_animations)[number];

export interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * Show skeleton instead of children
   */
  visible?: boolean;

  /**
   * Width of skeleton
   */
  width?: ResponsiveValue<number | string>;

  /**
   * Height of skeleton
   */
  height?: ResponsiveValue<number | string>;

  /**
   * Shortcut for width & height
   */
  size?: ResponsiveValue<number | string>;

  /**
   * Border radius
   */
  radius?: ResponsiveValue<Radius>;

  /**
   * Render a circle
   */
  circle?: boolean;

  /**
   * Rounded rectangle
   */
  rounded?: boolean;

  /**
   * Number of text lines
   */
  lines?: number;

  /**
   * Animation type
   */
  animation?: SkeletonAnimation;

  /**
   * Animation duration (ms)
   */
  duration?: number;

  /**
   * Animation delay (ms)
   */
  delay?: number;

  /**
   * Base color
   */
  color?: string;

  /**
   * Highlight color
   */
  highlightColor?: string;

  /**
   * Display inline
   */
  inline?: boolean;

  /**
   * Width:100%
   */
  fullWidth?: boolean;

  /**
   * Match children size
   */
  fitContent?: boolean;

  children?: React.ReactNode;
}
