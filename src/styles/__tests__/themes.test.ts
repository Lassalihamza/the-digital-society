import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { THEMES } from '../../context/PreferencesContext';

const css = ['tokens.css', 'themes.css']
  .map((file) => readFileSync(new URL(`../${file}`, import.meta.url), 'utf8'))
  .join('\n')
  .replace(/\/\*[\s\S]*?\*\//g, '');

/** Custom properties from every rule whose selector list applies to the theme. */
function tokensOf(theme: string): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [, selectors, body] of css.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    const applies = selectors
      .split(',')
      .some((s) => [':root', `[data-theme="${theme}"]`].includes(s.trim()));
    if (!applies) continue;
    for (const [, name, value] of body.matchAll(/(--[\w-]+):\s*([^;]+);/g)) out[name] = value.trim();
  }
  return out;
}

function luminance(hex: string): number {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = Number.parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: string, b: string): number {
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (light + 0.05) / (dark + 0.05);
}

const GROUNDS = ['--color-bg-paper', '--color-surface', '--color-surface-muted'];
const INKS = [
  '--color-text-primary',
  '--color-text-secondary',
  '--color-text-muted',
  '--color-primary',
  '--color-secondary',
  '--color-info',
  '--color-warning',
];

describe.each(THEMES)('theme %s', (theme) => {
  const tokens = tokensOf(theme);

  it.each(GROUNDS)('keeps every text colour readable on %s (WCAG AA)', (ground) => {
    for (const ink of INKS) {
      expect(contrast(tokens[ink], tokens[ground]), `${ink} on ${ground}`).toBeGreaterThanOrEqual(4.5);
    }
  });

  it('keeps button labels and highlighted terms readable', () => {
    for (const fill of ['--color-primary', '--color-primary-hover', '--color-secondary']) {
      expect(contrast(tokens['--color-text-inverted'], tokens[fill]), fill).toBeGreaterThanOrEqual(4.5);
    }
    for (const ink of ['--color-text-primary', '--color-primary']) {
      expect(contrast(tokens[ink], tokens['--color-primary-soft']), ink).toBeGreaterThanOrEqual(4.5);
    }
  });
});
