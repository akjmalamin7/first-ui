import { clsx, type ClassValue } from "clsx";
import React from "react";
import { twMerge } from "tailwind-merge";

import { responsiveClass, type ResponsiveValue } from "../../utiles";

import { gapMap, type Gap } from "../../utiles/map.types";
import {
  grid_align_map,
  grid_cols_map,
  grid_justify_map,
  type GridAlign,
  type GridCols,
  type GridJustify,
} from "./grid.types";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export interface GridProps extends React.HTMLAttributes<HTMLDivElement> {
  cols?: ResponsiveValue<GridCols>;

  gap?: ResponsiveValue<Gap>;

  align?: ResponsiveValue<GridAlign>;

  justify?: ResponsiveValue<GridJustify>;
}

export const Grid = React.forwardRef<HTMLDivElement, GridProps>(
  (
    {
      cols = 1,
      gap = 4,

      align,
      justify,

      className,

      children,

      ...props
    },
    ref,
  ) => {
    return (
      <div
        ref={ref}
        className={cn(
          "grid",

          responsiveClass(cols, grid_cols_map),

          responsiveClass(gap, gapMap),

          responsiveClass(align, grid_align_map),

          responsiveClass(justify, grid_justify_map),

          className,
        )}
        {...props}
      >
        {children}
      </div>
    );
  },
);

Grid.displayName = "Grid";

export default Grid;
