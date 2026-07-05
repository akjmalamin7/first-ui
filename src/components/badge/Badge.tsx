import { clsx, type ClassValue } from "clsx";
import { forwardRef } from "react";
import { twMerge } from "tailwind-merge";

import { responsiveClass } from "../../utiles";

import type { BadgeProps } from "./badge.types";

import {
  badge_border_map,
  badge_radius_map,
  badge_shadow_map,
  badge_size_map,
  badge_style_map,
} from "./badge.styles";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const DefaultLoader = () => (
  <span
    className="
      inline-block
      h-3
      w-3
      animate-spin
      rounded-full
      border-2
      border-current
      border-t-transparent
    "
  />
);

export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  (
    {
      variant = "soft",

      status = "primary",

      color,

      size = "md",

      radius = "full",

      shadow = "none",

      bordered = false,

      fullWidth = false,

      disabled = false,

      clickable = false,

      uppercase = false,

      truncate = false,

      dot = false,

      pulse = false,

      loading = false,

      loader,

      count,

      max = 99,

      showZero = false,

      leftSection,

      rightSection,

      removable,

      onRemove,

      className,

      children,

      ...props
    },
    ref,
  ) => {
    const currentColor = color ?? status;

    const sizeClass = responsiveClass(size, badge_size_map);

    const radiusClass = responsiveClass(radius, badge_radius_map);

    const displayCount =
      typeof count === "number" ? (count > max ? `${max}+` : count) : undefined;

    if (typeof count === "number" && count === 0 && !showZero) {
      return null;
    }

    return (
      <span
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center whitespace-nowrap font-medium transition-all",

          badge_style_map[variant][currentColor],

          sizeClass,

          radiusClass,

          badge_shadow_map[shadow],

          bordered && "border",

          bordered && badge_border_map[currentColor],

          fullWidth && "w-full",

          clickable && "cursor-pointer",

          disabled && "pointer-events-none opacity-50",

          uppercase && "uppercase",

          truncate && "truncate",

          className,
        )}
        {...props}
      >
        {" "}
        {/* Loading */}
        {loading && (
          <span className="mr-1.5 inline-flex shrink-0">
            {loader ?? <DefaultLoader />}
          </span>
        )}
        {/* Pulse */}
        {!loading && pulse && (
          <span className="relative mr-1.5 flex h-2.5 w-2.5 shrink-0">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-current opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-current" />
          </span>
        )}
        {/* Dot */}
        {!loading && !pulse && dot && (
          <span className="mr-1.5 h-2 w-2 shrink-0 rounded-full bg-current" />
        )}
        {/* Left Section */}
        {!loading && leftSection && (
          <span className="mr-1.5 inline-flex shrink-0 items-center">
            {leftSection}
          </span>
        )}
        {/* Count */}
        {displayCount !== undefined ? (
          <span>{displayCount}</span>
        ) : (
          <>
            {children}

            {/* Right Section */}
            {rightSection && (
              <span className="ml-1.5 inline-flex shrink-0 items-center">
                {rightSection}
              </span>
            )}
          </>
        )}
        {/* Remove */}
        {removable && (
          <button
            type="button"
            aria-label="Remove badge"
            className={cn(
              "ml-1.5 inline-flex h-4 w-4 items-center justify-center rounded-full transition-opacity",
              "opacity-70 hover:opacity-100",
              disabled && "pointer-events-none",
            )}
            onClick={(e) => {
              e.stopPropagation();
              onRemove?.();
            }}
          >
            ✕
          </button>
        )}
      </span>
    );
  },
);

Badge.displayName = "Badge";

export default Badge;
