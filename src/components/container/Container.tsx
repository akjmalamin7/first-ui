import { clsx, type ClassValue } from "clsx";
import React from "react";
import { twMerge } from "tailwind-merge";

import { responsiveClass } from "../../utiles";

import { paddingMap } from "../../utiles/map.types";
import { container_size_map, type ContainerProps } from "./container.types";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const Container = React.forwardRef<HTMLDivElement, ContainerProps>(
  (
    {
      as: Component = "div",

      size = "xl",

      padding = {
        initial: 4,
        lg: 6,
      },

      fluid = false,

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
          "mx-auto w-full",

          !fluid && responsiveClass(size, container_size_map),

          responsiveClass(padding, paddingMap),

          className,
        )}
        {...props}
      >
        {children}
      </Component>
    );
  },
);

Container.displayName = "Container";

export default Container;
