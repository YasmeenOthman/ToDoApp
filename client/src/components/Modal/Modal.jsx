import { useEffect, useId, useRef } from "react";
import "./Modal.css";

function Modal({
  modalTitle,
  message = "Are you sure?",
  confirmLabel = "Confirm",
  danger = false,
  onCancel,
  onConfirm,
}) {
  const dialogRef = useRef(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    dialog.showModal(); // focuses the first button (Cancel) automatically
    return () => dialog.close();
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className="modal"
      aria-labelledby={titleId}
      onCancel={(e) => {
        e.preventDefault(); // Escape key: let the parent decide
        onCancel();
      }}
      onClick={(e) => {
        // A click on the dark backdrop lands on the dialog element itself
        if (e.target === dialogRef.current) onCancel();
      }}
    >
      <div className="modal__body">
        <h2 id={titleId} className="modal__title">
          {modalTitle}
        </h2>
        <p className="modal__message">{message}</p>

        <div className="modal__actions">
          <button
            type="button"
            className="modal__btn modal__btn--cancel"
            onClick={onCancel}
          >
            Cancel
          </button>
          <button
            type="button"
            className={`modal__btn ${
              danger ? "modal__btn--danger" : "modal__btn--confirm"
            }`}
            onClick={onConfirm}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </dialog>
  );
}

export default Modal;
