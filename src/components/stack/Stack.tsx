import { clsx, type ClassValue } from "clsx";
import React from "react";
import { twMerge } from "tailwind-merge";

import { responsiveClass, type ResponsiveValue } from "../../utiles";

import { gapMap, type Gap } from "../../utiles/map.types";
import {
  stack_align_map,
  stack_content_map,
  stack_direction_map,
  stack_justify_map,
  stack_wrap_map,
  type StackAlign,
  type StackContent,
  type StackDirection,
  type StackJustify,
  type StackWrap,
} from "./stack.types";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export interface StackProps extends Omit<
  React.HTMLAttributes<HTMLDivElement>,
  "content"
> {
  as?: React.ElementType;

  direction?: ResponsiveValue<StackDirection>;

  gap?: ResponsiveValue<Gap>;

  justify?: ResponsiveValue<StackJustify>;

  align?: ResponsiveValue<StackAlign>;

  content?: ResponsiveValue<StackContent>;

  wrap?: ResponsiveValue<StackWrap>;

  inline?: boolean;

  fullWidth?: boolean;
}

export const Stack = React.forwardRef<HTMLDivElement, StackProps>(
  (
    {
      as: Component = "div",

      direction = "column",

      gap = 4,

      justify,

      align,

      content,

      wrap,

      inline = false,

      fullWidth = false,

      className,

      children,

      ...props
    },
    ref,
  ) => {
    return (
      <Component
        ref={ref}
        className={cn(
          inline ? "inline-flex" : "flex",

          responsiveClass(direction, stack_direction_map),

          responsiveClass(gap, gapMap),

          responsiveClass(justify, stack_justify_map),

          responsiveClass(align, stack_align_map),

          responsiveClass(content, stack_content_map),

          responsiveClass(wrap, stack_wrap_map),

          fullWidth && "w-full",

          className,
        )}
        {...props}
      >
        {children}
      </Component>
    );
  },
);

Stack.displayName = "Stack";

export default Stack;
