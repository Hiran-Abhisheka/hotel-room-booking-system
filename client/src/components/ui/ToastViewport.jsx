// Renders the toast stack. Each toast has a live-region role so screen readers
// hear new messages without stealing focus.
import { useToast } from '../../context/ToastContext';
import { IconAlert, IconCheck, IconClose, IconInfo } from './icons';
import './Toast.css';

const ICONS = {
  success: IconCheck,
  error: IconAlert,
  info: IconInfo,
};

export default function ToastViewport() {
  const { toasts, dismiss, pauseAll, resumeAll } = useToast();

  if (toasts.length === 0) {
    return null;
  }

  return (
    <div
      className="toast-viewport"
      aria-live="polite"
      aria-atomic="false"
      onMouseEnter={pauseAll}
      onMouseLeave={resumeAll}
    >
      {toasts.map((toast) => {
        const Icon = ICONS[toast.type] || IconInfo;

        return (
          <div
            key={toast.id}
            className={`toast toast--${toast.type}`}
            role={toast.type === 'error' ? 'alert' : 'status'}
          >
            <Icon className="toast__icon" />
            <p className="toast__message">{toast.message}</p>
            <button
              type="button"
              className="toast__close"
              aria-label="Dismiss notification"
              onClick={() => dismiss(toast.id)}
            >
              <IconClose />
            </button>
          </div>
        );
      })}
    </div>
  );
}
