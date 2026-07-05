import { clsx, type ClassValue } from "clsx";
import React, { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { twMerge } from "tailwind-merge";
import { responsiveClass, type ResponsiveValue } from "../../utiles";
import { modal_size_map, type ModalSize } from "./modal.types";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/* =========================
   TYPES
========================= */



export interface ModalButton {
  label: string;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "danger" | "ghost";
  disabled?: boolean;
}

export interface ModalProps {
  open: boolean;
  onClose: () => void;

  title?: React.ReactNode;
  children?: React.ReactNode;

  size?: ResponsiveValue<ModalSize>;

  buttons?: ModalButton[];
  footer?: React.ReactNode;

  closeOnOverlayClick?: boolean;
  closeOnEsc?: boolean;
}

/* =========================
   BUTTONS
========================= */

const buttonMap = {
  primary: "bg-blue-600 text-white hover:bg-blue-700",
  secondary: "bg-slate-200 text-black hover:bg-slate-300",
  danger: "bg-red-600 text-white hover:bg-red-700",
  ghost: "bg-transparent hover:bg-slate-100",
};

/* =========================
   FOCUS TRAP (REAL LOOP)
========================= */

function getFocusable(el: HTMLElement) {
  return el.querySelectorAll<HTMLElement>(
    'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
  );
}

/* =========================
   MODAL
========================= */

export const Modal: React.FC<ModalProps> = ({
  open,
  onClose,
  title,
  children,
  size = "md",
  buttons,
  footer,
  closeOnOverlayClick = true,
  closeOnEsc = true,
}) => {
  const modalRef = useRef<HTMLDivElement>(null);

  /* =========================
     ESC CLOSE
  ========================= */
  useEffect(() => {
    if (!open || !closeOnEsc) return;

    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handler);
    return () =>
      window.removeEventListener("keydown", handler);
  }, [open, closeOnEsc, onClose]);

  /* =========================
     SCROLL LOCK
  ========================= */
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  /* =========================
     REAL FOCUS TRAP
  ========================= */
  useEffect(() => {
    if (!open) return;

    const el = modalRef.current;
    if (!el) return;

    const focusables = getFocusable(el);
    const first = focusables[0];
    const last = focusables[focusables.length - 1];

    first?.focus();

    const handleTab = (e: KeyboardEvent) => {
      if (e.key !== "Tab") return;

      if (focusables.length === 0) return;

      if (e.shiftKey) {
        if (document.activeElement === first) {
          e.preventDefault();
          last?.focus();
        }
      } else {
        if (document.activeElement === last) {
          e.preventDefault();
          first?.focus();
        }
      }
    };

    window.addEventListener("keydown", handleTab);
    return () =>
      window.removeEventListener("keydown", handleTab);
  }, [open]);

  if (!open) return null;

  return createPortal(
    <div className="fixed inset-0 z-[9999] flex items-center justify-center">
      {/* OVERLAY */}
      <div
        className="absolute inset-0 bg-black/60 animate-fadeIn"
        onClick={
          closeOnOverlayClick ? onClose : undefined
        }
      />

      {/* MODAL */}
      <div
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        className={cn(
          "relative bg-white rounded-xl shadow-2xl flex flex-col max-h-[90vh] overflow-hidden",
          responsiveClass(size, modal_size_map),
          "animate-modalIn",
        )}
      >
        {/* HEADER */}
        {title && (
          <div className="px-5 py-4 border-b font-semibold text-lg shrink-0">
            {title}
          </div>
        )}

        {/* BODY (scrollable) */}
        <div className="px-5 py-4 flex-1 overflow-y-auto">
          {children}
        </div>

        {/* FOOTER */}
        <div className="px-5 py-3 border-t flex justify-end gap-2 shrink-0">
          {footer
            ? footer
            : buttons?.map((btn, i) => (
              <button
                key={i}
                onClick={btn.onClick}
                disabled={btn.disabled}
                className={cn(
                  "px-4 py-2 rounded-md text-sm transition",
                  buttonMap[
                  btn.variant ?? "primary"
                  ],
                  btn.disabled &&
                  "opacity-50 cursor-not-allowed",
                )}
              >
                {btn.label}
              </button>
            ))}
        </div>
      </div>
    </div>,
    document.body,
  );
};

export default Modal;