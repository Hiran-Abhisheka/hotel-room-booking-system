// Accessible guest count stepper (min 1, max 6) with 44px touch targets.
import { IconMinus, IconPlus } from './icons';
import './Stepper.css';

export default function Stepper({
  value,
  min = 1,
  max = 6,
  onChange,
  label = 'Guests',
  formatValue,
}) {
  const numeric = Number(value) || min;

  return (
    <div className="stepper" role="group" aria-label={label}>
      <button
        type="button"
        className="stepper__btn"
        aria-label={`Decrease ${label.toLowerCase()}`}
        onClick={() => onChange(Math.max(min, numeric - 1))}
        disabled={numeric <= min}
      >
        <IconMinus />
      </button>
      <span className="stepper__value" aria-live="polite">
        {formatValue ? formatValue(numeric) : `${numeric} ${numeric === 1 ? 'guest' : 'guests'}`}
      </span>
      <button
        type="button"
        className="stepper__btn"
        aria-label={`Increase ${label.toLowerCase()}`}
        onClick={() => onChange(Math.min(max, numeric + 1))}
        disabled={numeric >= max}
      >
        <IconPlus />
      </button>
    </div>
  );
}
