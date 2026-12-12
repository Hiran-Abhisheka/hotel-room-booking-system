// Theme switch with a small icon morph: the sun and moon rotate and fade
// through each other instead of snapping. Both icons are always in the DOM.
import { useTheme } from '../../context/ThemeContext';
import { IconMoon, IconSun } from '../ui/icons';
import './ThemeToggle.css';

export default function ThemeToggle() {
  const { resolvedTheme, toggleTheme } = useTheme();
  const next = resolvedTheme === 'dark' ? 'light' : 'dark';

  return (
    <button
      type="button"
      className={`theme-toggle${resolvedTheme === 'dark' ? ' is-dark' : ''}`}
      onClick={toggleTheme}
      aria-label={`Switch to ${next} theme`}
      title={`Switch to ${next} theme`}
    >
      <span className="theme-toggle__icons" aria-hidden="true">
        <IconSun className="theme-toggle__sun" />
        <IconMoon className="theme-toggle__moon" />
      </span>
    </button>
  );
}
