'use client';

import { useEffect, useRef } from 'react';

// Wraps content in a native <dialog>. Mount it to open, unmount it to close.
export default function Modal({ onClose, children }) {
  const ref = useRef(null);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;

  useEffect(() => {
    const d = ref.current;
    // Tell the app when the person closes the dialog (Esc key or clicking outside).
    // A late "close" event from an earlier close() can arrive after the dialog was
    // reopened (React's development double-run), so only react if it is really closed.
    const handle = () => {
      if (!d.open) closeRef.current();
    };
    d.addEventListener('close', handle);
    if (!d.open) d.showModal();
    return () => {
      // Stop listening *before* closing, so closing because of unmount
      // (including React's double-run in development) is never mistaken for the user closing it.
      d.removeEventListener('close', handle);
      if (d.open) d.close();
    };
  }, []);

  return (
    <dialog
      ref={ref}
      aria-labelledby="dn"
      onClick={(e) => {
        if (e.target === e.currentTarget) ref.current.close();
      }}
    >
      <div className="dl">{children}</div>
    </dialog>
  );
}
