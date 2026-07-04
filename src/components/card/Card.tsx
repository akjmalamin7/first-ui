import { clsx, type ClassValue } from "clsx";
import React from "react";
import { twMerge } from "tailwind-merge";

import { responsiveClass } from "../../utiles";

import { borderMap, paddingMap, radiusMap } from "../../utiles/map.types";
import {
  card_background_map,
  card_shadow_map,
  type CardProps,
} from "./card.types";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  (
    {
      as: Component = "div",

      shadow = "md",
      background = "white",

      padding = 4,
      radius = "lg",
      border = "none",

      fullWidth = false,
      hover = false,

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
          card_background_map[background],

          responsiveClass(shadow, card_shadow_map),

          responsiveClass(padding, paddingMap),

          responsiveClass(radius, radiusMap),

          responsiveClass(border, borderMap),

          fullWidth && "w-full",

          hover &&
            "transition-all duration-200 hover:-translate-y-1 hover:shadow-xl",

          className,
        )}
        {...props}
      >
        {children}
      </Component>
    );
  },
);

Card.displayName = "Card";

export default Card;
