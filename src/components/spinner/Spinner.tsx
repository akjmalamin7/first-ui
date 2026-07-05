import { clsx, type ClassValue } from "clsx";
import { forwardRef } from "react";
import { twMerge } from "tailwind-merge";
import { responsiveClass } from "../../utiles";
import "./spinner.types";

import {
  spinner_color_map,
  spinner_size_map,
  spinner_speed_map,
} from "./spinner.styles";

import type { SpinnerProps } from "./spinner.types";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const Spinner = forwardRef<HTMLDivElement, SpinnerProps>(
  (
    {
      size = "md",
      color = "primary",
      variant = "border",
      thickness = 2,
      speed = "normal",

      loading = true,

      label,

      center = false,
      overlay = false,
      fullScreen = false,

      className,

      children,

      ...props
    },
    ref,
  ) => {
    if (!loading) {
      return <>{children}</>;
    }

    const spinner = (() => {
      switch (variant) {
        case "dots":
          return (
            <div
              className={cn(
                "flex items-center gap-1",
                spinner_color_map[color],
              )}
            >
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className="h-2 w-2 rounded-full bg-current animate-bounce"
                  style={{
                    animationDelay: `${i * 0.15}s`,
                  }}
                />
              ))}
            </div>
          );

        case "bars":
          return (
            <div
              className={cn("flex items-end gap-1", spinner_color_map[color])}
            >
              {[0, 1, 2, 3].map((i) => (
                <span
                  key={i}
                  className="w-1 rounded bg-current animate-pulse"
                  style={{
                    height: `${12 + i * 4}px`,
                    animationDelay: `${i * 0.15}s`,
                  }}
                />
              ))}
            </div>
          );

        case "grow":
          return (
            <span
              className={cn(
                responsiveClass(size, spinner_size_map),
                spinner_color_map[color],
                "rounded-full bg-current animate-pulse",
              )}
            />
          );

        case "pulse":
          return (
            <span
              className={cn(
                responsiveClass(size, spinner_size_map),
                spinner_color_map[color],
                "rounded-full bg-current animate-ping",
              )}
            />
          );

        case "ring":
          return (
            <span
              className={cn(
                responsiveClass(size, spinner_size_map),
                spinner_color_map[color],
                spinner_speed_map[speed],
                "rounded-full border-2 border-current border-dashed",
              )}
              style={{
                borderWidth: thickness,
              }}
            />
          );

        case "dual-ring":
          return (
            <span
              className={cn(
                responsiveClass(size, spinner_size_map),
                spinner_color_map[color],
                spinner_speed_map[speed],
                "rounded-full border-solid border-current border-t-transparent border-b-transparent",
              )}
              style={{
                borderWidth: thickness,
              }}
            />
          );

        case "orbit":
          return (
            <div
              className={cn(
                responsiveClass(size, spinner_size_map),
                "relative",
              )}
            >
              <span
                className={cn(
                  "absolute inset-0 rounded-full border border-current opacity-30",
                  spinner_color_map[color],
                )}
              />

              <span
                className={cn(
                  "absolute h-2 w-2 rounded-full bg-current",
                  spinner_color_map[color],
                  spinner_speed_map[speed],
                )}
                style={{
                  top: "-2px",
                  left: "50%",
                  transform: "translateX(-50%)",
                  transformOrigin: "center 18px",
                }}
              />
            </div>
          );

        default:
          return (
            <span
              className={cn(
                responsiveClass(size, spinner_size_map),
                spinner_color_map[color],
                spinner_speed_map[speed],
                "rounded-full border-solid border-current border-t-transparent",
              )}
              style={{
                borderWidth: thickness,
              }}
            />
          );
      }
    })();

    const content = (
      <div
        ref={ref}
        className={cn(
          "inline-flex flex-col items-center justify-center gap-2",

          center && "w-full",

          className,
        )}
        {...props}
      >
        {spinner}

        {label && <span className="text-sm text-slate-500">{label}</span>}
      </div>
    );

    if (fullScreen) {
      return (
        <div
          className={cn(
            "fixed inset-0 z-50 flex items-center justify-center",
            overlay && "bg-black/40 backdrop-blur-sm",
          )}
        >
          {content}
        </div>
      );
    }

    if (overlay) {
      return (
        <div className="absolute inset-0 flex items-center justify-center bg-white/60 backdrop-blur-sm">
          {content}
        </div>
      );
    }

    if (center) {
      return (
        <div className="flex w-full items-center justify-center">{content}</div>
      );
    }

    return content;
  },
);

Spinner.displayName = "Spinner";

export default Spinner;
