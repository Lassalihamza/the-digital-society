import type { PlatformRoute } from './platform';

export type PhenomenonId =
  | 'majority-illusion'
  | 'spiral-of-silence'
  | 'illusory-truth'
  | 'algorithmic-curation';

export type PhenomenonPillar = 'theory' | 'lab' | 'applied';

export type LabStage = 'discover' | 'explore' | 'investigate';

export type ReferenceCategory =
  | 'communication-theory'
  | 'network-math'
  | 'digital-public-opinion'
  | 'cognition';

export interface BilingualText {
  ar: string;
  en: string;
}

export interface AcademicReference {
  id: string;
  citationNumber: number;
  authors: string;
  year: number;
  title: string;
  journalOrPublisher: string;
  apaCitation: string;
  doiOrUrl?: string;
  category: ReferenceCategory;
  phenomena: PhenomenonId[];
  keyFinding: BilingualText;
  researchUseNote: BilingualText;
  /** Detail the author should confirm against the printed source: shown as [VERIFY]. */
  verify?: BilingualText;
}

export interface ExperimentDefinition {
  id: PhenomenonId;
  number: string;
  slug: string;
  status: 'live' | 'upcoming';
  title: BilingualText;
  subtitle: BilingualText;
  summary: BilingualText;
  accentToken: string;
  pillars: readonly {
    id: PhenomenonPillar;
    route: PlatformRoute;
    label: BilingualText;
  }[];
  labStages: readonly {
    route: PlatformRoute;
    label: BilingualText;
  }[];
}

export interface TheoryVsAppliedContrast {
  id: string;
  stage: BilingualText;
  shortLabel?: BilingualText;
  flawedTheoreticalDraft: BilingualText;
  flawedReason: BilingualText;
  soundAppliedDraft: BilingualText;
  appliedReason: BilingualText;
  proofChips?: BilingualText[];
}

export interface OperationalizationRow {
  id: string;
  shortLabel?: BilingualText;
  concept: BilingualText;
  operationalDefinition: BilingualText;
  measurableIndicators: BilingualText;
  collectionMethod: BilingualText;
  referenceIds?: string[];
}

export interface CaseStudyStep {
  stepNumber: string;
  shortLabel?: BilingualText;
  title: BilingualText;
  content: BilingualText;
  exampleBox?: BilingualText;
  referenceIds?: string[];
}

export interface AppliedChecklistItem {
  id: string;
  criterion: BilingualText;
  explanation: BilingualText;
}

export interface PhenomenonLabPreset {
  topology: 'scale-free' | 'erdos-renyi';
  strategy: 'hubs' | 'random' | 'peripheral';
  prevalence: number;
  assortativity: 'default' | 'disassortative' | 'assortative';
  xRay: boolean;
}

export interface PhenomenonAppliedGuide {
  subtitle: BilingualText;
  problemFraming: BilingualText;
  contrasts: TheoryVsAppliedContrast[];
  operationalizationMatrix: OperationalizationRow[];
  caseStudy: {
    title: BilingualText;
    contextNote: BilingualText;
    steps: CaseStudyStep[];
    /** Two-layer comparison drawn inside the analysis step. */
    chart: {
      stepNumber: string;
      visible: { label: BilingualText; pct: number };
      baseline: { label: BilingualText; pct: number };
      gapLabel: BilingualText;
    };
    /** Study 01 opens the Investigate lab with this preset. */
    labPreset?: PhenomenonLabPreset;
    /** Studies 02-04 open their lab with this shared-link state. */
    labState?: string;
  };
  checklist: AppliedChecklistItem[];
  worksheet: ThesisWorksheetContent;
}

export interface ThesisWorksheetField {
  id: string;
  label: BilingualText;
  placeholder: BilingualText;
}

export interface ThesisWorksheetContent {
  fields: ThesisWorksheetField[];
  /** Paragraph with {fieldId} slots, assembled from the student's answers. */
  template: BilingualText;
}
