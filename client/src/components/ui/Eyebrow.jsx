// Small secondary pill with an accent dot above section titles.
export default function Eyebrow({ children, className = '' }) {
  return <p className={`eyebrow ${className}`.trim()}>{children}</p>;
}
