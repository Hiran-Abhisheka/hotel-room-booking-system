// Palette contrast guard (WCAG 2.x). This test reads the real tokens.css,
// parses the `--name: #hex;` declarations, resolves ONE level of `var(--x)`
// aliases, and checks every foreground/background pair we actually use.
//
// It is deliberately a test and not a script: if someone nudges a colour later,
// CI fails before the change can ship. Thresholds follow WCAG AA:
//   4.5:1 for normal text, 3:1 for large text and non-text UI (borders, focus).
import fs from 'node:fs';
import path from 'node:path';

const TOKENS_PATH = path.join(__dirname, '..', '..', 'src', 'styles', 'tokens.css');

// ---- Read and resolve tokens ------------------------------------------------

function readTokens() {
  const css = fs.readFileSync(TOKENS_PATH, 'utf8');
  const map = new Map();
  // Matches `--token: value;` but ignores braces so nested rules cannot leak.
  const declaration = /(--[a-z0-9-]+)\s*:\s*([^;{}]+);/gi;
  let match = declaration.exec(css);
  while (match) {
    map.set(match[1], match[2].trim());
    match = declaration.exec(css);
  }
  return map;
}

function hexOf(map, name, depth = 0) {
  const raw = map.get(name);
  if (!raw) return null;
  // Follow at most one alias, e.g. --on-primary: var(--surface);
  const alias = raw.match(/^var\(\s*(--[a-z0-9-]+)\s*\)$/i);
  if (alias) {
    return depth === 0 ? hexOf(map, alias[1], depth + 1) : null;
  }
  const hex = raw.match(/#([0-9a-f]{6})/i);
  return hex ? `#${hex[1].toLowerCase()}` : null;
}

// ---- WCAG 2.x mathematics ---------------------------------------------------

function channelToLinear(value) {
  const c = value / 255;
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
}

function relativeLuminance(hex) {
  const value = Number.parseInt(hex.slice(1), 16);
  const r = (value >> 16) & 0xff;
  const g = (value >> 8) & 0xff;
  const b = value & 0xff;
  return 0.2126 * channelToLinear(r) + 0.7152 * channelToLinear(g) + 0.0722 * channelToLinear(b);
}

function contrast(foreground, background) {
  const a = relativeLuminance(foreground);
  const b = relativeLuminance(background);
  const lighter = Math.max(a, b);
  const darker = Math.min(a, b);
  return (lighter + 0.05) / (darker + 0.05);
}

function ratioFor(map, foreground, background) {
  const fg = hexOf(map, `--${foreground}`);
  const bg = hexOf(map, `--${background}`);
  if (!fg) throw new Error(`Token --${foreground} is missing or is not a hex value`);
  if (!bg) throw new Error(`Token --${background} is missing or is not a hex value`);
  return contrast(fg, bg);
}

// ---- The pairs we use -------------------------------------------------------

// Normal text and meaningful icons: 4.5:1.
const TEXT_PAIRS = [
  ['P1', 'text', 'bg'],
  ['P2', 'text', 'surface'],
  ['P3', 'text', 'secondary'],
  ['P4', 'text-muted', 'bg'],
  ['P5', 'text-muted', 'surface'],
  ['P6', 'text-muted', 'secondary'],
  ['P7', 'primary', 'bg'],
  ['P8', 'primary', 'surface'],
  ['P9', 'on-primary', 'primary'],
  ['P10', 'on-primary', 'primary-hover'],
  ['P11', 'on-primary-muted', 'primary'],
  ['P12', 'on-primary-muted', 'primary-hover'],
  ['P13', 'bg', 'primary'],
  ['P14', 'accent-strong', 'bg'],
  ['P15', 'accent-strong', 'surface'],
  ['P16', 'accent-strong', 'secondary'],
  ['P17', 'on-primary', 'accent-strong'],
  ['P18', 'error', 'bg'],
  ['P19', 'error', 'surface'],
  ['P20', 'error', 'error-bg'],
  ['P21', 'success', 'bg'],
  ['P22', 'success', 'surface'],
  ['P23', 'success', 'success-bg'],
  ['P24', 'text', 'accent'],
];

// Non-text UI (field borders, focus rings): 3:1.
const UI_PAIRS = [
  ['U1', 'border-input', 'surface'],
  ['U2', 'border-input', 'bg'],
  ['U3', 'primary', 'bg'],
  ['U4', 'primary', 'surface'],
  ['U5', 'bg', 'primary'],
];

const tokens = readTokens();

describe('palette contrast (tokens.css)', () => {
  test.each(TEXT_PAIRS)('%s: %s on %s >= 4.5', (id, foreground, background) => {
    const ratio = ratioFor(tokens, foreground, background);
    expect(ratio).toBeGreaterThanOrEqual(4.5);
  });

  test.each(UI_PAIRS)('%s: %s on %s >= 3.0', (id, foreground, background) => {
    const ratio = ratioFor(tokens, foreground, background);
    expect(ratio).toBeGreaterThanOrEqual(3.0);
  });
});
