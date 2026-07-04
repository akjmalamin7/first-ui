import { clsx, type ClassValue } from "clsx";
import React from "react";
import { twMerge } from "tailwind-merge";

import { responsiveClass, type ResponsiveValue } from "../../utiles";

import {
  text_align_map,
  text_color_map,
  text_leading_map,
  text_select_map,
  text_size_map,
  text_tracking_map,
  text_transform_map,
  text_weight_map,
  type TextAlign,
  type TextColor,
  type TextLeading,
  type TextSelect,
  type TextSize,
  type TextTracking,
  type TextTransform,
  type TextWeight,
} from "./text.types";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const gradientDirectionMap = {
  r: "bg-gradient-to-r",
  l: "bg-gradient-to-l",
  t: "bg-gradient-to-t",
  b: "bg-gradient-to-b",
  tr: "bg-gradient-to-tr",
  tl: "bg-gradient-to-tl",
  br: "bg-gradient-to-br",
  bl: "bg-gradient-to-bl",
} as const;

export interface TextGradient {
  from: string;
  to: string;
  via?: string;
  direction?: keyof typeof gradientDirectionMap;
}

export interface TextProps extends React.HTMLAttributes<HTMLElement> {
  as?: React.ElementType;

  color?: TextColor;

  size?: ResponsiveValue<TextSize>;
  weight?: ResponsiveValue<TextWeight>;
  align?: ResponsiveValue<TextAlign>;

  transform?: ResponsiveValue<TextTransform>;
  tracking?: ResponsiveValue<TextTracking>;
  leading?: ResponsiveValue<TextLeading>;
  select?: ResponsiveValue<TextSelect>;

  lineClamp?: 1 | 2 | 3 | 4 | 5 | 6;

  italic?: boolean;
  underline?: boolean;
  truncate?: boolean;

  gradient?: TextGradient;

  copyable?: boolean;
}

export const Text = ({
  as: Component = "p",

  color = "primary",

  size = "md",
  weight = "normal",
  align,

  transform,
  tracking,
  leading,
  select,

  lineClamp,

  italic = false,
  underline = false,
  truncate = false,

  gradient,

  copyable = false,

  className,
  children,

  ...props
}: TextProps) => {
  const handleCopy = async () => {
    if (!copyable) return;

    if (typeof children !== "string") return;

    try {
      await navigator.clipboard.writeText(children);
    } catch (err) {
      console.error(err);
    }
  };

  const gradientClass = gradient
    ? cn(
        gradientDirectionMap[gradient.direction ?? "r"],
        gradient.from,
        gradient.via,
        gradient.to,
        "bg-clip-text text-transparent",
      )
    : "";

  return (
    <Component
      onClick={handleCopy}
      className={cn(
        responsiveClass(size, text_size_map),
        responsiveClass(weight, text_weight_map),
        responsiveClass(align, text_align_map),

        responsiveClass(transform, text_transform_map),
        responsiveClass(tracking, text_tracking_map),
        responsiveClass(leading, text_leading_map),
        responsiveClass(select, text_select_map),

        !gradient && text_color_map[color],

        italic && "italic",

        underline && "underline",

        truncate && "truncate",

        lineClamp && `line-clamp-${lineClamp}`,

        gradientClass,

        copyable && "cursor-pointer select-none",

        className,
      )}
      {...props}
    >
      {children}
    </Component>
  );
};

export default Text;
