import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { Close } from "./icons";

/** Accessible dialog: Escape closes, body scroll locks, focus moves inside. */
export default function Modal({ open, onClose, labelledBy, children, className = "" }) {
  const panelRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);

    const timer = window.setTimeout(() => {
      const node = panelRef.current;
      if (!node) return;
      const target = node.querySelector(
        "input, select, textarea, button:not([data-dialog-close]), a[href]",
      );
      (target || node).focus();
    }, 40);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      window.clearTimeout(timer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  if (!open) return null;

  return createPortal(
    <div className="fixed inset-0 z-[90] flex items-end justify-center sm:items-center sm:p-6">
      <div
        className="anim-fade absolute inset-0 bg-navy/60 backdrop-blur-[3px]"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy}
        tabIndex={-1}
        className="anim-fade-up relative max-h-[92svh] w-full overflow-y-auto rounded-t-2xl bg-white p-6 shadow-2xl outline-none sm:max-w-lg sm:rounded-2xl sm:p-8"
      >
        <button
          type="button"
          data-dialog-close
          onClick={onClose}
          aria-label="Close dialog"
          className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full text-navy/50 transition-colors hover:bg-ivory hover:text-navy"
        >
          <Close className="h-4 w-4" />
        </button>
        {children}
      </div>
    </div>,
    document.body,
  );
}
