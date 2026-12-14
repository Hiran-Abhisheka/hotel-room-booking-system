// Alert: an inline message for form and page errors. Errors use role="alert"
// so assistive technology announces them immediately.
import { IconAlert, IconCheck, IconClose, IconInfo } from './icons';
import './Alert.css';

const ICONS = {
  info: IconInfo,
  success: IconCheck,
  warning: IconAlert,
  error: IconAlert,
};

export default function Alert({ tone = 'info', title, children, onDismiss }) {
  const Icon = ICONS[tone] || IconInfo;

  return (
    <div className={`alert alert--${tone}`} role={tone === 'error' ? 'alert' : 'status'}>
      <Icon className="alert__icon" />
      <div className="alert__body">
        {title ? <p className="alert__title">{title}</p> : null}
        {children ? <div className="alert__text">{children}</div> : null}
      </div>
      {onDismiss ? (
        <button
          type="button"
          className="alert__close"
          aria-label="Dismiss message"
          onClick={onDismiss}
        >
          <IconClose />
        </button>
      ) : null}
    </div>
  );
}
