import type { PlatformRoute } from './platform';

export type PhenomenonId = 'majority-illusion' | 'spiral-of-silence';

export type PhenomenonPillar = 'theory' | 'lab' | 'applied';

export type LabStage = 'discover' | 'explore' | 'investigate';

export type ReferenceCategory =
  | 'communication-theory'
  | 'network-math'
  | 'digital-public-opinion';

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
}

export interface PhenomenonMeta {
  id: PhenomenonId;
  code: string;
  scientificTitle: BilingualText;
  explanatorySubtitle: BilingualText;
  status: 'live' | 'upcoming';
  referenceIds: string[];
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
  flawedTheoreticalDraft: BilingualText;
  flawedReason: BilingualText;
  soundAppliedDraft: BilingualText;
  appliedReason: BilingualText;
}

export interface OperationalizationRow {
  id: string;
  concept: BilingualText;
  operationalDefinition: BilingualText;
  measurableIndicators: BilingualText;
  collectionMethod: BilingualText;
  referenceIds?: string[];
}

export interface CaseStudyStep {
  stepNumber: string;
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
    labPreset: PhenomenonLabPreset;
  };
  checklist: AppliedChecklistItem[];
}
