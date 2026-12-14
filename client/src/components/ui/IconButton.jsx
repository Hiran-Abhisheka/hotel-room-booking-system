// IconButton: a square button with an accessible label.
import './IconButton.css';

export default function IconButton({ label, className = '', children, ...props }) {
  return (
    <button
      type="button"
      className={`icon-btn ${className}`.trim()}
      aria-label={label}
      title={label}
      {...props}
    >
      {children}
    </button>
  );
}
