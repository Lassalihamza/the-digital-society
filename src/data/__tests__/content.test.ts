import { describe, expect, it } from 'vitest';
import { rich } from '../../utils/richText';
import { splitAuthors, toRis } from '../../utils/risExport';
import { decodeSim, type SimField } from '../../engine/simState';
import { FEED_FIELDS, SPIRAL_FIELDS, TRUTH_FIELDS } from '../../engine/simFields';
import { CHAPTER_FIGURES } from '../../components/phenomenon/figures';
import { PLAYABLE_FIGURES } from '../../components/phenomenon/figures/playable';
import { EXPERIMENT_LIST } from '../experiments';
import { GLOSSARY } from '../glossary';
import { APPLIED_GUIDES, THEORY_CONTENT } from '../phenomena';
import { ACADEMIC_REFERENCES } from '../references';

const byId = new Map(ACADEMIC_REFERENCES.map((ref) => [ref.id, ref]));
const citedIn = (value: unknown) =>
  [...JSON.stringify(value).matchAll(/"refId":"([^"]+)"/g)].map((m) => m[1]);

describe('bibliography', () => {
  it('has unique ids and consecutive citation numbers', () => {
    expect(byId.size).toBe(ACADEMIC_REFERENCES.length);
    expect(ACADEMIC_REFERENCES.map((ref) => ref.citationNumber)).toEqual(
      ACADEMIC_REFERENCES.map((_, index) => index + 1),
    );
  });

  it('gives every source either a DOI/URL or a [VERIFY] note', () => {
    for (const ref of ACADEMIC_REFERENCES) {
      expect(Boolean(ref.doiOrUrl || ref.verify), ref.id).toBe(true);
    }
  });

  it('exports complete RIS records', () => {
    for (const ref of ACADEMIC_REFERENCES) {
      const ris = toRis(ref);
      expect(ris, ref.id).toMatch(/^TY {2}- (JOUR|BOOK|CHAP|RPRT)\r\nAU {2}- /);
      expect(ris.endsWith('ER  - ')).toBe(true);
      if (/\d+\(\d+\)/.test(ref.journalOrPublisher)) {
        expect(ris, ref.id).toContain('TY  - JOUR');
      }
      const ampersand = ref.authors.includes('et al.') ? 0 : 1;
      if (ref.authors.includes('&') && ampersand) {
        expect(splitAuthors(ref.authors).length, ref.id).toBe(
          ref.authors.split(/\.,\s/).length,
        );
      }
    }
  });
});

describe.each(EXPERIMENT_LIST)('study $number ($id)', ({ id }) => {
  it.each(['ar', 'en'] as const)('cites only real sources tagged to it (%s)', (lang) => {
    const theory = THEORY_CONTENT[id][lang];
    const cited = new Set([
      ...citedIn(theory.sections),
      ...theory.endnotes.referenceIds,
    ]);
    expect(cited.size).toBeGreaterThanOrEqual(5);
    for (const refId of cited) {
      expect(byId.get(refId)?.phenomena, `${id}: ${refId}`).toContain(id);
    }
  });

  it('cites the same sources in Arabic and English', () => {
    const { ar, en } = THEORY_CONTENT[id];
    expect(new Set(citedIn(ar.sections))).toEqual(new Set(citedIn(en.sections)));
    expect(ar.sections.map((s) => s.id)).toEqual(en.sections.map((s) => s.id));
  });

  it('has a complete applied guide', () => {
    const guide = APPLIED_GUIDES[id];
    expect(guide.contrasts.length).toBeGreaterThanOrEqual(3);
    expect(guide.operationalizationMatrix.length).toBeGreaterThanOrEqual(3);
    const refs = [
      ...guide.operationalizationMatrix.flatMap((row) => row.referenceIds ?? []),
      ...guide.caseStudy.steps.flatMap((step) => step.referenceIds ?? []),
    ];
    for (const refId of refs) {
      expect(byId.get(refId)?.phenomena, `${id}: ${refId}`).toContain(id);
    }
    const { chart, steps, labPreset, labState } = guide.caseStudy;
    expect(steps.some((step) => step.stepNumber === chart.stepNumber)).toBe(true);
    expect(Boolean(labPreset || labState)).toBe(true);
  });

  it('uses every worksheet field in both templates', () => {
    const { fields, template } = APPLIED_GUIDES[id].worksheet;
    for (const text of [template.ar, template.en]) {
      const slots = new Set([...text.matchAll(/\{(\w+)\}/g)].map((m) => m[1]));
      expect(slots).toEqual(new Set(fields.map((field) => field.id)));
    }
  });
});

it('case-study lab links set every parameter of their lab', () => {
  const check = <P extends object>(
    fields: readonly SimField<P>[],
    state: string | undefined,
  ) => {
    const params = decodeSim(fields, state ?? '', {} as P);
    for (const field of fields) expect(params).toHaveProperty(String(field.key));
  };
  check(SPIRAL_FIELDS, APPLIED_GUIDES['spiral-of-silence'].caseStudy.labState);
  check(TRUTH_FIELDS, APPLIED_GUIDES['illusory-truth'].caseStudy.labState);
  check(FEED_FIELDS, APPLIED_GUIDES['algorithmic-curation'].caseStudy.labState);
});

it('parses the compact prose markup', () => {
  expect(rich('a **b** {{C d}} [[x-1]].')).toEqual([
    { type: 'text', text: 'a ' },
    { type: 'strong', text: 'b' },
    { type: 'text', text: ' ' },
    { type: 'bdi', text: 'C d' },
    { type: 'text', text: ' ' },
    { type: 'ref', refId: 'x-1' },
    { type: 'text', text: '.' },
  ]);
});

describe('reading layer', () => {
  it.each(EXPERIMENT_LIST)('study $number: every figure sits at a passage that exists', ({ id }) => {
    const places = new Set(
      THEORY_CONTENT[id].ar.sections.flatMap((section) => [
        section.id,
        ...(section.subsections ?? []).map((_, index) => `${section.id}/${index}`),
      ]),
    );
    for (const place of Object.keys(CHAPTER_FIGURES[id])) expect(places).toContain(place);
    expect(Object.keys(CHAPTER_FIGURES[id]).length).toBeGreaterThanOrEqual(4);
    expect(PLAYABLE_FIGURES[id].length).toBeGreaterThan(0);
  });

  it.each(['ar', 'en'] as const)('every glossary term is a bold term in a chapter (%s)', (lang) => {
    const bold = new Set(
      EXPERIMENT_LIST.flatMap(({ id }) =>
        [...JSON.stringify(THEORY_CONTENT[id][lang].sections).matchAll(/"type":"strong","text":"([^"]+)"/g)].map((m) => m[1]),
      ),
    );
    for (const term of Object.keys(GLOSSARY[lang])) expect(bold).toContain(term);
  });
});
