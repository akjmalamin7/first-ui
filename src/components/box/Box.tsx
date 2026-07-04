import { clsx, type ClassValue } from "clsx";
import React from "react";
import { twMerge } from "tailwind-merge";

import { responsiveClass } from "../../utiles";

import {
  borderMap,
  flex_basis_map,
  flex_order_map,
  margin_bottom_map,
  margin_left_map,
  margin_right_map,
  margin_top_map,
  margin_x_map,
  margin_y_map,
  marginMap,
  paddingMap,
  radiusMap,
} from "../../utiles/map.types";
import {
  box_display_map,
  box_overflow_map,
  box_position_map,
  type BoxProps,
} from "./box.types";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const Box = React.forwardRef<HTMLElement, BoxProps>(
  (
    {
      as: Component = "div",

      padding,
      margin,
      mt,
      mb,
      ml,
      mr,
      mx,
      my,

      radius,
      border,

      display,

      position,

      overflow,

      width,
      height,

      fullWidth,

      className,

      children,
      basis,
      order,
      style,

      ...props
    },
    ref,
  ) => {
    return (
      <Component
        ref={ref}
        style={{
          width,
          height,
          ...style,
        }}
        className={cn(
          responsiveClass(display, box_display_map),

          responsiveClass(position, box_position_map),

          responsiveClass(overflow, box_overflow_map),

          responsiveClass(padding, paddingMap),
          responsiveClass(basis, flex_basis_map),
          responsiveClass(order, flex_order_map),
          responsiveClass(margin, marginMap),
          responsiveClass(mt, margin_top_map),
          responsiveClass(mb, margin_bottom_map),
          responsiveClass(ml, margin_left_map),
          responsiveClass(mr, margin_right_map),
          responsiveClass(mx, margin_x_map),
          responsiveClass(my, margin_y_map),
          responsiveClass(radius, radiusMap),

          responsiveClass(border, borderMap),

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

Box.displayName = "Box";

export default Box;
