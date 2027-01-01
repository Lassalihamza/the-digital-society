import { expect, it } from 'vitest';
import { DEFAULT_PREFERENCES, parsePreferences } from '../PreferencesContext';

it('falls back to defaults for missing, broken or unknown values', () => {
  for (const source of [null, '', '{oops', '42', '[]', '{"theme":"neon","scale":9,"look":1}']) {
    expect(parsePreferences(source), String(source)).toEqual(DEFAULT_PREFERENCES);
  }
});

it('round-trips a saved choice', () => {
  const saved = { ...DEFAULT_PREFERENCES, theme: 'night', typeface: 'clear', scale: 3, calm: true, look: 'hijab' } as const;
  expect(parsePreferences(JSON.stringify(saved))).toEqual(saved);
});
