import type { Language } from '../../types/platform';
import type { PhenomenonId } from '../../types/phenomenon';
import { EXPERIMENTS } from '../experiments';
import { rich } from '../../utils/richText';
import type {
  ConceptLabMapping,
  PhenomenonTheoryContent,
} from './majorityIllusion';

interface TheorySectionSource {
  id: string;
  shortLabel: string;
  title: string;
  paragraphs: readonly string[];
  pullQuote?: string;
  subsections?: readonly { title: string; paragraphs: readonly string[] }[];
  callout?: { title: string; body: string };
}

export interface TheorySource {
  subtitle: string;
  minutes: number;
  sections: readonly TheorySectionSource[];
  bridgeRows: readonly ConceptLabMapping[];
  nextTitle: string;
  nextDescription: string;
}

/** Turns compact chapter prose into the structure TheoryPage renders. */
export function buildTheory(
  id: PhenomenonId,
  language: Language,
  source: TheorySource,
): PhenomenonTheoryContent {
  const experiment = EXPERIMENTS[id];
  const isAr = language === 'ar';
  const n = experiment.number;

  const sections = source.sections.map((section, index) => ({
    id: section.id,
    number: String(index + 1).padStart(2, '0'),
    shortLabel: section.shortLabel,
    title: section.title,
    paragraphs: section.paragraphs.map(rich),
    pullQuote: section.pullQuote ? rich(section.pullQuote) : undefined,
    subsections: section.subsections?.map((sub) => ({
      title: sub.title,
      paragraphs: sub.paragraphs.map(rich),
    })),
    callout: section.callout
      ? { title: section.callout.title, body: rich(section.callout.body) }
      : undefined,
  }));

  // Endnotes list exactly what the prose cites, in order of first appearance.
  const referenceIds = [
    ...new Set(
      [...JSON.stringify(sections).matchAll(/"refId":"([^"]+)"/g)].map(
        (match) => match[1],
      ),
    ),
  ];

  return {
    masthead: {
      eyebrow: isAr
        ? `الدراسة ${n} · التأصيل النظري`
        : `PHENOMENON ${n} · THEORETICAL FRAMEWORK`,
      title: experiment.title[language],
      titleBdi: isAr ? experiment.title.en : undefined,
      subtitle: source.subtitle,
      readingTime: isAr
        ? `${source.minutes} دقائق قراءة`
        : `${source.minutes} min read`,
      sourcesCountLabel: isAr
        ? `المصادر المستشهد بها: ${referenceIds.length}`
        : `${referenceIds.length} cited sources`,
      jumpToLabLabel: isAr
        ? 'انتقل مباشرة إلى المختبر التفاعلي'
        : 'Jump straight to Interactive Lab',
    },
    sidebar: {
      outlineTitle: isAr ? 'محاور التأصيل النظري' : 'Framework Sections',
      pathTitle: isAr ? 'مسار الدراسة الأكاديمية' : 'Academic Study Path',
      pathSteps: experiment.pillars.map((pillar, index) => ({
        number: `0${index + 1}`,
        label: pillar.label[language],
        route: pillar.route,
        isCurrent: pillar.id === 'theory',
      })),
    },
    sections,
    bridgeTable: {
      colCommunication: isAr
        ? 'المفهوم في علوم الإعلام والاتصال'
        : 'Concept in Media & Communication',
      colLab: isAr ? 'التمثيل في المختبر التفاعلي' : 'Representation in the Lab',
      rows: source.bridgeRows,
    },
    endnotes: {
      heading: isAr
        ? 'قائمة الهوامش والمصادر الموظّفة في هذا التأصيل'
        : 'Endnotes & Sources Cited in This Framework',
      openInDbLabel: isAr ? 'عرض في قاعدة المصادر' : 'View in database',
      referenceIds,
    },
    nextStep: {
      eyebrow: isAr ? 'الركيزة التالية · المختبر' : 'NEXT PILLAR · THE LAB',
      title: source.nextTitle,
      description: source.nextDescription,
      primaryCta: isAr
        ? `انتقل إلى ${n}.2 · المختبر التفاعلي`
        : `Go to ${n}.2 · Interactive Lab`,
      secondaryCta: isAr
        ? `تصفّح ${n}.3 · الدليل التطبيقي`
        : `Browse ${n}.3 · Applied Guide`,
    },
  };
}
