// Pill filter/quick-select chip with 44px minimum touch target.
import './Chip.css';

export default function Chip({ active = false, className = '', children, ...props }) {
  return (
    <button
      type="button"
      className={`chip${active ? ' is-active' : ''} ${className}`.trim()}
      aria-pressed={active}
      {...props}
    >
      {children}
    </button>
  );
}
