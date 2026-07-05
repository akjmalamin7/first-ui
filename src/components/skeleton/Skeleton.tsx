import { clsx, type ClassValue } from "clsx";
import React, { forwardRef } from "react";
import { twMerge } from "tailwind-merge";

import { responsiveClass } from "../../utiles";

import { height_map, radiusMap, width_map } from "../../utiles/map.types";

import { skeleton_animation_map } from "./skeleton.styles";
import type { SkeletonProps } from "./skeleton.types";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const Skeleton = forwardRef<HTMLDivElement, SkeletonProps>(
  (
    {
      visible = true,

      width,
      height,
      size,

      radius = 3,

      circle = false,
      rounded = false,

      lines,

      animation = "wave",

      duration = 1500,
      delay = 0,

      color = "#e5e7eb",
      highlightColor = "#f8fafc",

      inline = false,
      fullWidth = false,
      fitContent = false,

      className,
      style,

      children,

      ...props
    },
    ref,
  ) => {
    if (!visible) {
      return <>{children}</>;
    }

    const radiusClass = responsiveClass(radius, radiusMap);

    const widthClass = !size && width ? responsiveClass(width, width_map) : "";

    const heightClass =
      !size && height ? responsiveClass(height, height_map) : "";

    const sizeWidthClass = size ? responsiveClass(size, width_map) : "";

    const sizeHeightClass = size ? responsiveClass(size, height_map) : "";

    const skeletonStyle: React.CSSProperties = {
      ...style,

      animationDuration: `${duration}ms`,
      animationDelay: `${delay}ms`,

      "--fastui-skeleton-color": color,
      "--fastui-skeleton-highlight": highlightColor,
    } as React.CSSProperties;

    const baseClass = cn(
      "bg-[var(--fastui-skeleton-color)]",

      skeleton_animation_map[animation],

      circle ? "rounded-full" : rounded ? "rounded-lg" : radiusClass,

      sizeWidthClass,
      sizeHeightClass,

      widthClass,
      heightClass,

      inline ? "inline-block" : "block",

      fullWidth && "w-full",

      fitContent && "w-fit",

      className,
    );

    return (
      <div
        ref={ref}
        aria-hidden="true"
        aria-busy="true"
        className={baseClass}
        style={skeletonStyle}
        {...props}
      >
        {" "}
        {lines ? (
          <div className="flex w-full flex-col gap-2">
            {Array.from({ length: lines }).map((_, index) => (
              <div
                key={index}
                className={cn(
                  "bg-(--fastui-skeleton-color)",
                  skeleton_animation_map[animation],
                  circle
                    ? "rounded-full"
                    : rounded
                      ? "rounded-lg"
                      : radiusClass,
                  index === lines - 1 ? "w-3/4" : "w-full",
                )}
                style={{
                  height: 14,
                  animationDuration: `${duration}ms`,
                  animationDelay: `${delay + index * 80}ms`,
                }}
              />
            ))}
          </div>
        ) : (
          (children ?? (
            <span
              className="block"
              style={{
                minHeight: !height && !size ? 16 : undefined,
              }}
            />
          ))
        )}
      </div>
    );
  },
);

Skeleton.displayName = "Skeleton";

export default Skeleton;
