// Moonstone spinner used for buttons and lazy route fallbacks.
import { Moonstone } from '../ornaments/Ornaments';
import './Spinner.css';

export default function Spinner({ label = 'Loading', size = 'sm' }) {
  return (
    <span className={`spinner spinner--${size}`} role="status">
      <Moonstone size={size === 'lg' ? 76 : 24} className="moonstone-spinner__ring" />
      <span className="sr-only">{label}</span>
    </span>
  );
}
