// Initials avatar with a deterministic palette tone hashed from the person's name.
import './Avatar.css';

function getInitials(name) {
  const parts = String(name || '')
    .trim()
    .split(/\s+/)
    .filter(Boolean);

  if (parts.length === 0) return '?';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function hashName(name) {
  const text = String(name || 'staff');
  let hash = 0;
  for (let i = 0; i < text.length; i += 1) {
    hash = (hash * 31 + text.charCodeAt(i)) % 997;
  }
  return hash % 4;
}

export default function Avatar({ name, initials, size = 'md', className = '' }) {
  const tone = hashName(name || initials);
  const label = initials || getInitials(name);

  return (
    <span
      className={`avatar avatar--${size} avatar--tone-${tone} ${className}`.trim()}
      aria-hidden="true"
    >
      {label}
    </span>
  );
}
