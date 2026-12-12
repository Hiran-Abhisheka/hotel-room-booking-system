// Toast notifications: a tiny provider with success/error/info helpers.
// Toasts auto-dismiss after five seconds and pause while hovered.
import { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react';

const ToastContext = createContext(null);
const TOAST_MS = 5000;

let nextId = 1;

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const timers = useRef(new Map());

  const dismiss = useCallback((id) => {
    setToasts((current) => current.filter((toast) => toast.id !== id));

    const timer = timers.current.get(id);
    if (timer) {
      clearTimeout(timer);
      timers.current.delete(id);
    }
  }, []);

  const push = useCallback(
    (type, message) => {
      const id = nextId++;
      setToasts((current) => [...current, { id, type, message }]);
      timers.current.set(
        id,
        setTimeout(() => dismiss(id), TOAST_MS),
      );

      return id;
    },
    [dismiss],
  );

  // Hovering the toast stack cancels every pending dismissal. Leaving restarts
  // a full five seconds (a deliberate simplification of true remaining time).
  const pauseAll = useCallback(() => {
    timers.current.forEach((timer) => clearTimeout(timer));
    timers.current.clear();
  }, []);

  const resumeAll = useCallback(() => {
    toasts.forEach((toast) => {
      if (!timers.current.has(toast.id)) {
        timers.current.set(
          toast.id,
          setTimeout(() => dismiss(toast.id), TOAST_MS),
        );
      }
    });
  }, [toasts, dismiss]);

  const value = useMemo(
    () => ({
      toasts,
      dismiss,
      pauseAll,
      resumeAll,
      success: (message) => push('success', message),
      error: (message) => push('error', message),
      info: (message) => push('info', message),
    }),
    [toasts, dismiss, pauseAll, resumeAll, push],
  );

  return <ToastContext.Provider value={value}>{children}</ToastContext.Provider>;
}

export function useToast() {
  const context = useContext(ToastContext);

  if (!context) {
    throw new Error('useToast must be used inside a ToastProvider');
  }

  return context;
}
