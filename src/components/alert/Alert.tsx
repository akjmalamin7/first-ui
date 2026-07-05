/* eslint-disable react-hooks/rules-of-hooks */
import { clsx, type ClassValue } from "clsx";
import React, { forwardRef, useMemo, useState } from "react";
import { twMerge } from "tailwind-merge";

import {
  alert_border_map,
  alert_size_map,
  alert_style_map,
} from "./alert.styles";

import { DefaultLoader, alert_icon_map } from "./alert.icons";

import type { AlertSize, AlertStatus, AlertVariant } from "./alert.types";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export interface AlertProps extends Omit<
  React.HTMLAttributes<HTMLDivElement>,
  "title"
> {
  variant?: AlertVariant;

  /**
   * Semantic status
   */
  status?: AlertStatus;

  /**
   * Override status color
   */
  color?: AlertStatus;

  /**
   * sm | md | lg
   */
  size?: AlertSize;

  title?: React.ReactNode;

  icon?: React.ReactNode;

  /**
   * Hide default icon
   */
  hideIcon?: boolean;

  /**
   * Loading state
   */
  loading?: boolean;

  /**
   * Custom loader
   */
  loader?: React.ReactNode;

  /**
   * Right side actions
   */
  actions?: React.ReactNode;

  /**
   * Show close button
   */
  closable?: boolean;

  /**
   * Extra border
   */
  bordered?: boolean;

  rounded?: boolean;

  fullWidth?: boolean;

  onClose?: () => void;
}

export const Alert = forwardRef<HTMLDivElement, AlertProps>(
  (
    {
      variant = "soft",
      status = "primary",
      color,

      size = "md",

      title,

      icon,

      hideIcon = false,

      loading = false,

      loader,

      actions,

      closable = false,

      bordered = false,

      rounded = true,

      fullWidth = true,

      className,

      children,

      onClose,

      ...props
    },
    ref,
  ) => {
    const [visible, setVisible] = useState(true);

    if (!visible) return null;

    const currentColor = color ?? status;

    const currentSize = alert_size_map[size];

    const currentIcon = useMemo(() => {
      if (loading) {
        return loader ?? <DefaultLoader />;
      }

      if (icon) return icon;

      if (hideIcon) return null;

      return (
        <span className={currentSize.icon}>{alert_icon_map[currentColor]}</span>
      );
    }, [loading, loader, icon, hideIcon, currentSize.icon, currentColor]);

    const handleClose = () => {
      setVisible(false);
      onClose?.();
    };

    return (
      <div
        ref={ref}
        role="alert"
        aria-live="polite"
        className={cn(
          "flex items-start",

          alert_style_map[variant][currentColor],

          currentSize.wrapper,

          bordered && "border",

          bordered && alert_border_map[currentColor],

          rounded && "rounded-lg",

          fullWidth && "w-full",

          className,
        )}
        {...props}
      >
        {currentIcon && <div className="mt-0.5 shrink-0">{currentIcon}</div>}

        <div className="min-w-0 flex-1">
          {title && (
            <div className={cn("font-semibold", currentSize.title)}>
              {title}
            </div>
          )}

          {children && (
            <div className={cn(title && "mt-1", currentSize.body)}>
              {children}
            </div>
          )}
        </div>

        {actions && <div className="ml-3 shrink-0">{actions}</div>}

        {closable && (
          <button
            type="button"
            aria-label="Close Alert"
            onClick={handleClose}
            className={cn(
              "ml-2 shrink-0 rounded p-1 transition-opacity hover:opacity-70",
              currentSize.close,
            )}
          >
            ✕
          </button>
        )}
      </div>
    );
  },
);

Alert.displayName = "Alert";

export default Alert;
