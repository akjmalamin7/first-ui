import { clsx, type ClassValue } from "clsx";
import React from "react";
import { twMerge } from "tailwind-merge";

import { responsiveClass, type ResponsiveValue } from "../../utiles";

import {
  flex_align_map,
  flex_basis_map,
  flex_content_map,
  flex_direction_map,
  flex_justify_map,
  flex_order_map,
  flex_wrap_map,
  gapMap,
  type FlexAlign,
  type FlexBasis,
  type FlexContent,
  type FlexDirection,
  type FlexJustify,
  type FlexOrder,
  type FlexWrap,
  type Gap,
} from "../../utiles/map.types";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export interface FlexProps extends Omit<
  React.HTMLAttributes<HTMLDivElement>,
  "content"
> {
  as?: React.ElementType;

  direction?: ResponsiveValue<FlexDirection>;

  justify?: ResponsiveValue<FlexJustify>;

  align?: ResponsiveValue<FlexAlign>;

  content?: ResponsiveValue<FlexContent>;

  wrap?: ResponsiveValue<FlexWrap>;

  gap?: ResponsiveValue<Gap>;

  inline?: boolean;

  grow?: boolean;

  shrink?: boolean;

  fullWidth?: boolean;
  basis?: ResponsiveValue<FlexBasis>;

  order?: ResponsiveValue<FlexOrder>;
}

export const Flex = React.forwardRef<HTMLDivElement, FlexProps>(
  (
    {
      as: Component = "div",

      direction,

      justify,

      align,

      content,

      wrap,

      gap,

      inline = false,

      grow = false,

      shrink = true,

      fullWidth = false,

      className,

      basis,
      order,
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

          responsiveClass(direction, flex_direction_map),

          responsiveClass(justify, flex_justify_map),

          responsiveClass(align, flex_align_map),

          responsiveClass(content, flex_content_map),

          responsiveClass(wrap, flex_wrap_map),

          responsiveClass(basis, flex_basis_map),
          responsiveClass(order, flex_order_map),
          responsiveClass(gap, gapMap),

          grow && "grow",

          !shrink && "shrink-0",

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

Flex.displayName = "Flex";

export default Flex;
