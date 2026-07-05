import { clsx, type ClassValue } from "clsx";
import React, { forwardRef } from "react";
import { twMerge } from "tailwind-merge";
import "./progress.css";
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/* =========================
   COLOR SYSTEM
========================= */
const colorMap = {
  primary: "bg-blue-600",
  secondary: "bg-slate-600",
  success: "bg-green-600",
  info: "bg-sky-600",
  warning: "bg-yellow-500",
  danger: "bg-red-600",
} as const;

type Color = keyof typeof colorMap;

/* =========================
   TYPES
========================= */
export interface ProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  value?: number | string;
  min?: number;
  max?: number;
  color?: Color;
  indeterminate?: boolean;
  showValue?: boolean;
  striped?: boolean;
  animated?: boolean;
  height?: number;
}

/* =========================
   COMPONENT
========================= */
export const Progress = forwardRef<HTMLDivElement, ProgressProps>(
  (
    {
      value = 0,
      min = 0,
      max = 100,
      color = "primary",
      indeterminate = false,
      showValue = false,
      striped = false,
      animated = true,
      height = 6,
      className,
      ...props
    },
    ref,
  ) => {
    /* ======================
       SAFE VALUE
    ====================== */
    const parsed = Number(value);
    const safeValue = Number.isFinite(parsed) ? parsed : 0;

    const clamped = Math.min(Math.max(safeValue, min), max);

    const percentage = ((clamped - min) / (max - min)) * 100;
    const stripedClass =
      "bg-[repeating-linear-gradient(45deg,rgba(255,255,255,0.3),rgba(255,255,255,0.3)10px,transparent10px,transparent20px)]";

    const movingStripe = animated
      ? "animate-[progressMove_1s_linear_infinite]"
      : "";
    /* ======================
       COLOR CLASS
    ====================== */
    const barColor = colorMap[color] ?? colorMap.primary;
    const animatedClass = animated
      ? "transition-[width] duration-700 ease-in-out"
      : "";
    return (
      <div ref={ref} className={cn("w-full", className)} {...props}>
        {/* TRACK */}
        <div
          className="w-full bg-slate-200 rounded-full overflow-hidden"
          style={{ height }}
        >
          {/* INDETERMINATE */}
          {indeterminate ? (
            <div className={cn("h-full w-1/3 bg-blue-500 animate-pulse")} />
          ) : (
            <div
              className={cn(
                "h-full ",
                barColor,
                animatedClass,
                stripedClass,
                movingStripe,
                striped &&
                  "bg-[repeating-linear-gradient(45deg,rgba(255,255,255,0.3),rgba(255,255,255,0.3)10px,transparent10px,transparent20px)]",
                animated && "ease-out",
              )}
              style={{
                width: `${percentage}%`,
              }}
            />
          )}
        </div>

        {/* VALUE */}
        {showValue && (
          <div className="mt-1 text-sm text-gray-600">
            {Math.round(percentage)}%
          </div>
        )}
      </div>
    );
  },
);

Progress.displayName = "Progress";

export default Progress;
