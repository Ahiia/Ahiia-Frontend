import { useEffect, useRef } from "react";

// Shared overlay behaviour for admin dialogs and drawers while `open`:
// focuses `initialFocusRef`, locks page scroll, and closes on Escape.
export default function useDialog(open, onClose, initialFocusRef) {
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  });

  useEffect(() => {
    if (!open) return undefined;
    initialFocusRef?.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") onCloseRef.current?.();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [open, initialFocusRef]);
}
