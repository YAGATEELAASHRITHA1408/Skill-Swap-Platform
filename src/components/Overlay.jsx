import { useEffect, useRef } from "react";

// Dimmed backdrop + centered dialog. Clicking the backdrop closes it.
export function Overlay({ children, onClose, labby, wide }) {
  return (
    <div className="overlay" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div
        className={"modal" + (wide ? " modal-wide" : "")}
        role="dialog"
        aria-modal="true"
        aria-labelledby={labby}
      >
        {children}
      </div>
    </div>
  );
}

// Close the active modal when Escape is pressed.
export function useEscClose(onClose) {
  const cb = useRef(onClose);
  cb.current = onClose;
  useEffect(() => {
    const handler = (e) => e.key === "Escape" && cb.current();
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);
}
