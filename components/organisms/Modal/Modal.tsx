"use client";

import { useEffect, useRef } from "react";
import Close from "@/components/atoms/Icon/Close";
import "./modal.scss";

type ModalProps = {
  open: boolean;
  onClose: () => void;
  /** Mono line above the title. */
  eyebrow?: React.ReactNode;
  title: string;
  /** narrow: 760px (confirmation). Default 920px. */
  size?: "narrow";
  children: React.ReactNode;
};

// A native <dialog>: showModal() traps focus, makes the page inert and closes on Escape.
export default function Modal({ open, onClose, eyebrow, title, size, children }: ModalProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      className={["jstn-modal", size && `jstn-modal--${size}`].filter(Boolean).join(" ")}
      aria-labelledby="jstn-modal-title"
      onClose={onClose}
      // A click on the backdrop lands on the dialog element itself.
      onClick={(event) => event.target === ref.current && onClose()}
    >
      <div className="jstn-modal__panel">
        <div className="jstn-modal__head">
          <div className="jstn-modal__heading">
            {eyebrow && <div className="jstn-modal__eyebrow">{eyebrow}</div>}
            <h2 className="jstn-modal__title" id="jstn-modal-title">
              {title}
              <span className="jstn-modal__stop">.</span>
            </h2>
          </div>
          <button className="jstn-modal__close" type="button" aria-label="Close" onClick={onClose}>
            <Close className="jstn-modal__close-icon" />
          </button>
        </div>
        <div className="jstn-modal__body">{children}</div>
      </div>
    </dialog>
  );
}
