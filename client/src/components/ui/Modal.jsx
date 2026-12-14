// Modal dialog built on <dialog>: focus trap, Escape and the top layer are
// native. This component adds backdrop click, scroll lock and focus return.
import { useEffect, useRef } from 'react';
import IconButton from './IconButton';
import { IconClose } from './icons';
import './Modal.css';

export default function Modal({
  open,
  title,
  onClose,
  children,
  footer,
  labelledBy = 'modal-title',
}) {
  const dialogRef = useRef(null);
  const previouslyFocused = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) {
      return undefined;
    }

    if (open && !dialog.open) {
      previouslyFocused.current = document.activeElement;
      dialog.showModal();
      document.body.style.overflow = 'hidden';
    }

    if (!open && dialog.open) {
      dialog.close();
    }

    return () => {
      if (dialog.open) {
        dialog.close();
      }

      document.body.style.overflow = '';

      if (previouslyFocused.current && typeof previouslyFocused.current.focus === 'function') {
        previouslyFocused.current.focus();
      }
    };
  }, [open]);

  if (!open) {
    return null;
  }

  return (
    <dialog
      ref={dialogRef}
      className="modal"
      aria-modal="true"
      aria-labelledby={labelledBy}
      onClick={(event) => {
        // A click on the backdrop targets the dialog element itself.
        if (event.target === dialogRef.current && !event.defaultPrevented) {
          onClose();
        }
      }}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
    >
      <div className="modal__dialog">
        <header className="modal__header">
          <h2 className="modal__title" id={labelledBy}>
            {title}
          </h2>
          <IconButton label="Close dialog" onClick={onClose}>
            <IconClose />
          </IconButton>
        </header>
        <div className="modal__body">{children}</div>
        {footer ? <footer className="modal__footer">{footer}</footer> : null}
      </div>
    </dialog>
  );
}
