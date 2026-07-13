"use client";

import { useEffect, useRef } from "react";

/**
 * Shared accessibility behavior for modal dialogs (CancelOrderDialog,
 * RateOrderDialog, and any future ones): Escape closes the dialog, and
 * focus moves into it on open and back to whatever triggered it on
 * close. Without this, keyboard/screen-reader users can open a dialog
 * with no reliable way to close or navigate it — role="dialog" alone
 * doesn't do any of this automatically.
 *
 * Returns a ref to attach to the dialog's outermost element.
 */
export function useDialogA11y(isOpen: boolean, onClose: () => void) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      triggerRef.current = document.activeElement as HTMLElement;
      // Focus the first focusable element inside the dialog once it's mounted.
      const id = requestAnimationFrame(() => {
        const focusable = dialogRef.current?.querySelector<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
        );
        focusable?.focus();
      });
      return () => cancelAnimationFrame(id);
    } else {
      triggerRef.current?.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  return dialogRef;
}
