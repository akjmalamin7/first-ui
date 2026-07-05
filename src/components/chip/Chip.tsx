import { clsx, type ClassValue } from "clsx";
import React, { forwardRef, useState, type KeyboardEvent } from "react";
import { twMerge } from "tailwind-merge";

import { responsiveClass } from "../../utiles";

import {
  chip_border_map,
  chip_radius_map,
  chip_shadow_map,
  chip_size_map,
  chip_style_map,
} from "./chip.styles";

import type { ChipProps } from "./chip.types";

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

export const Chip = forwardRef<HTMLDivElement, ChipProps>(
  (
    {
      variant = "soft",

      color = "primary",

      size = "md",

      radius = "full",

      shadow = "none",

      bordered = false,

      disabled = false,

      clickable = false,

      selectable = false,

      selected: controlledSelected,

      loading = false,

      loader,

      removable = false,

      leftSection,

      rightSection,

      fullWidth = false,

      truncate = false,

      uppercase = false,

      className,

      children,

      onClick,

      onKeyDown,

      onSelect,

      onRemove,

      ...props
    },
    ref,
  ) => {
    const [internalSelected, setInternalSelected] = useState(false);

    const selected = controlledSelected ?? internalSelected;

    const sizeClass = responsiveClass(size, chip_size_map);

    const radiusClass = responsiveClass(radius, chip_radius_map);

    const handleSelect = () => {
      if (disabled || !selectable) return;

      const next = !selected;

      if (controlledSelected === undefined) {
        setInternalSelected(next);
      }

      onSelect?.(next);
    };

    const handleClick: React.MouseEventHandler<HTMLDivElement> = (event) => {
      if (disabled) return;

      handleSelect();

      onClick?.(event);
    };

    const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
      if (disabled) return;

      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();

        handleSelect();
      }

      onKeyDown?.(event);
    };

    return (
      <div
        ref={ref}
        role={clickable || selectable ? "button" : undefined}
        tabIndex={disabled ? -1 : clickable || selectable ? 0 : undefined}
        aria-selected={selectable ? selected : undefined}
        aria-disabled={disabled || undefined}
        onClick={handleClick}
        onKeyDown={handleKeyDown}
        className={cn(
          "inline-flex items-center whitespace-nowrap font-medium transition-all duration-200 select-none",

          chip_style_map[variant][color],

          sizeClass,

          radiusClass,

          chip_shadow_map[shadow],

          bordered && "border",

          bordered && chip_border_map[color],

          fullWidth && "w-full",

          truncate && "truncate",

          uppercase && "uppercase",

          disabled && "pointer-events-none opacity-50",

          (clickable || selectable) && "cursor-pointer",

          selected && "ring-2 ring-offset-1 ring-current",

          className,
        )}
        {...props}
      >
        {" "}
        {/* Loading */}
        {loading && (
          <span className="mr-2 inline-flex shrink-0">
            {loader ?? <DefaultLoader />}
          </span>
        )}
        {/* Left Section */}
        {!loading && leftSection && (
          <span className="mr-2 inline-flex shrink-0 items-center">
            {leftSection}
          </span>
        )}
        {/* Content */}
        <span className="min-w-0 flex-1 truncate">{children}</span>
        {/* Right Section */}
        {!loading && rightSection && (
          <span className="ml-2 inline-flex shrink-0 items-center">
            {rightSection}
          </span>
        )}
        {/* Remove Button */}
        {removable && (
          <button
            type="button"
            aria-label="Remove chip"
            className={cn(
              "ml-2 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full",
              "opacity-70 transition-opacity hover:opacity-100",
              "focus:outline-none focus:ring-2 focus:ring-current",
            )}
            onClick={(e) => {
              e.stopPropagation();
              if (!disabled) {
                onRemove?.();
              }
            }}
          >
            ✕
          </button>
        )}
      </div>
    );
  },
);

Chip.displayName = "Chip";

export default Chip;
