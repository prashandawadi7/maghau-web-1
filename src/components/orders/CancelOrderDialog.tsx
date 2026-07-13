"use client";

import { Button } from "@/components/ui/Button";
import { cancellationReasons } from "@/data/cancellation-reasons";
import { useDialogA11y } from "@/hooks/useDialogA11y";
import { AnimatePresence, motion } from "framer-motion";
import { AlertTriangle, X } from "lucide-react";
import { useState } from "react";

interface CancelOrderDialogProps {
  orderId: string;
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (reason: string) => void;
}

export function CancelOrderDialog({ orderId, isOpen, onClose, onConfirm }: CancelOrderDialogProps) {
  const [selectedReason, setSelectedReason] = useState<string | null>(null);
  const dialogRef = useDialogA11y(isOpen, onClose);

  function handleConfirm() {
    if (!selectedReason) return;
    onConfirm(selectedReason);
    setSelectedReason(null);
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-ink/40 backdrop-blur-[1px]"
            aria-hidden
          />
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="cancel-order-title"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-4 bottom-4 z-50 mx-auto max-w-md rounded-2xl border border-border bg-white p-6 sm:inset-x-auto sm:top-1/2 sm:right-auto sm:left-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-red-50">
                  <AlertTriangle size={16} className="text-red-500" />
                </div>
                <h2 id="cancel-order-title" className="text-base font-semibold text-ink">
                  Cancel order {orderId}?
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="text-ink-muted hover:text-ink"
              >
                <X size={18} />
              </button>
            </div>

            <p className="mt-3 text-sm text-ink-muted">
              Let us know why you&apos;re cancelling — this helps us improve.
            </p>

            <div className="mt-4 flex flex-col gap-2">
              {cancellationReasons.map((reason) => (
                <label
                  key={reason}
                  className="flex cursor-pointer items-center gap-3 rounded-xl border border-border px-3.5 py-2.5 text-sm text-ink has-[:checked]:border-brand-600 has-[:checked]:bg-brand-50/60"
                >
                  <input
                    type="radio"
                    name="cancel-reason"
                    value={reason}
                    checked={selectedReason === reason}
                    onChange={() => setSelectedReason(reason)}
                    className="h-4 w-4 accent-brand-600"
                  />
                  {reason}
                </label>
              ))}
            </div>

            <div className="mt-6 flex gap-3">
              <Button variant="secondary" size="md" onClick={onClose} className="flex-1">
                Keep Order
              </Button>
              <Button
                size="md"
                onClick={handleConfirm}
                disabled={!selectedReason}
                className="flex-1 bg-red-600 hover:bg-red-700"
              >
                Confirm Cancellation
              </Button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
