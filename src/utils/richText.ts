import type { InlineTextSegment } from '../data/phenomena/majorityIllusion';

const TOKEN = /\*\*(.+?)\*\*|\{\{(.+?)\}\}|\[\[([a-z0-9-]+)\]\]/g;

/**
 * Compact authoring syntax for academic prose:
 * `**strong**`, `{{Latin term kept LTR}}` and `[[reference-id]]` footnotes.
 */
export function rich(source: string): InlineTextSegment[] {
  const segments: InlineTextSegment[] = [];
  let cursor = 0;
  for (const match of source.matchAll(TOKEN)) {
    if (match.index > cursor) {
      segments.push({ type: 'text', text: source.slice(cursor, match.index) });
    }
    if (match[1] !== undefined) segments.push({ type: 'strong', text: match[1] });
    else if (match[2] !== undefined) segments.push({ type: 'bdi', text: match[2] });
    else segments.push({ type: 'ref', refId: match[3] });
    cursor = match.index + match[0].length;
  }
  if (cursor < source.length) {
    segments.push({ type: 'text', text: source.slice(cursor) });
  }
  return segments;
}
