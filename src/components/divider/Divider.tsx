/* eslint-disable @typescript-eslint/no-explicit-any */
import { clsx } from "clsx";
import React from "react";
import { twMerge } from "tailwind-merge";

import { responsiveClass, type ResponsiveValue } from "../../utiles";

import {
  divider_color_map,
  divider_orientation_map,
  divider_variant_map,
  type DividerColor,
  type DividerOrientation,
  type DividerVariant,
} from "./divider.types";

function cn(...inputs: any[]) {
  return twMerge(clsx(inputs));
}

export interface DividerProps extends React.HTMLAttributes<HTMLDivElement> {
  orientation?: ResponsiveValue<DividerOrientation>;

  variant?: ResponsiveValue<DividerVariant>;

  color?: DividerColor;

  label?: React.ReactNode;
}

export const Divider = ({
  orientation = "horizontal",
  variant = "solid",
  color = "default",
  label,
  className,
  ...props
}: DividerProps) => {
  const isVertical =
    typeof orientation === "string" ? orientation === "vertical" : false;

  if (label && !isVertical) {
    return (
      <div
        className={cn("flex items-center w-full gap-4", className)}
        {...props}
      >
        <div
          className={cn(
            "flex-1 border-t",
            divider_color_map[color],
            responsiveClass(variant, divider_variant_map),
          )}
        />

        <span className="text-sm text-slate-500 whitespace-nowrap">
          {label}
        </span>

        <div
          className={cn(
            "flex-1 border-t",
            divider_color_map[color],
            responsiveClass(variant, divider_variant_map),
          )}
        />
      </div>
    );
  }

  return (
    <div
      className={cn(
        responsiveClass(orientation, divider_orientation_map),

        orientation === "horizontal" ? "border-t" : "border-l",

        divider_color_map[color],

        responsiveClass(variant, divider_variant_map),

        className,
      )}
      {...props}
    />
  );
};

export default Divider;
