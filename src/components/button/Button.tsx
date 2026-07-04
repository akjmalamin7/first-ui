import { clsx, type ClassValue } from "clsx";
import React from "react";
import { twMerge } from "tailwind-merge";

import { responsiveClass, type ResponsiveValue } from "../../utiles";

import {
  button_size_map,
  button_variants,
  type ButtonColor,
  type ButtonSize,
  type ButtonVariant,
} from "./button.type";

import {
  borderMap,
  gapMap,
  paddingMap,
  radiusMap,
  type Border,
  type Gap,
  type Padding,
  type Radius,
} from "../../utiles/map.types";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  color?: ButtonColor;

  size?: ResponsiveValue<ButtonSize>;

  padding?: ResponsiveValue<Padding>;
  radius?: ResponsiveValue<Radius>;
  border?: ResponsiveValue<Border>;
  gap?: ResponsiveValue<Gap>;

  block?: boolean;

  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;

  loading?: boolean;
}
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = "fill",
      color = "primary",

      size = "md",

      padding,
      radius,
      border,
      gap,

      block = false,

      loading = false,

      leftIcon,
      rightIcon,

      className,
      children,

      disabled,

      ...props
    },
    ref,
  ) => {
    const base =
      "inline-flex items-center justify-center font-medium transition-all duration-200 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50";

    return (
      <button
        ref={ref}
        disabled={disabled || loading}
        className={cn(
          base,

          button_variants[variant][color],

          responsiveClass(size, button_size_map),

          responsiveClass(padding, paddingMap),
          responsiveClass(radius, radiusMap),
          responsiveClass(border, borderMap),
          responsiveClass(gap, gapMap),

          block ? "w-full" : "w-auto",

          className,
        )}
        {...props}
      >
        {loading ? <span className="animate-spin">⌛</span> : leftIcon}

        {children}

        {!loading && rightIcon}
      </button>
    );
  },
);

Button.displayName = "Button";

export default Button;
