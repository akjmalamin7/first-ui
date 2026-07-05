import { clsx, type ClassValue } from "clsx";
import React from "react";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export interface SpacerProps extends React.HTMLAttributes<HTMLDivElement> {
  as?: React.ElementType;

  /**
   * Flex grow value
   * @default 1
   */
  grow?: number;
}

export const Spacer = React.forwardRef<HTMLDivElement, SpacerProps>(
  ({ as: Component = "div", grow = 1, className, ...props }, ref) => {
    return (
      <Component
        ref={ref}
        className={cn("min-w-0 min-h-0", className)}
        style={{
          flexGrow: grow,
          flexShrink: 1,
          flexBasis: 0,
        }}
        {...props}
      />
    );
  },
);

Spacer.displayName = "Spacer";

export default Spacer;
