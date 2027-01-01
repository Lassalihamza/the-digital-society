import type { ComponentType } from 'react';
import type { PhenomenonId } from '../../../types/phenomenon';
import { EverydayScenePlate } from '../theory/EverydayScenePlate';
import { SignalledConceptMap } from '../theory/SignalledConceptMap';
import { TheoryStoryMap } from '../theory/TheoryStoryMap';
import { EngagementDial, ExposureOrEffect, GatekeeperDesk, SortTheFeed } from './CurationFigures';
import { TrendMaker } from './MajorityFigures';
import { EffectSizeClouds, LineJudgement, SilenceScrubber, ThresholdTable } from './SilenceFigures';
import { DrawTheCurve, FluencyPair, PauseAndAsk, RepeatCard, SameClaimHunt } from './TruthFigures';

/**
 * Which figure follows which passage. Keys are a section id, or
 * `section/index` to place a figure directly after one subsection.
 */
export const CHAPTER_FIGURES: Record<PhenomenonId, Readonly<Record<string, ComponentType>>> = {
  'majority-illusion': {
    concept: EverydayScenePlate,
    roots: TheoryStoryMap,
    mechanism: SignalledConceptMap,
    manifestations: TrendMaker,
  },
  'spiral-of-silence': {
    concept: SilenceScrubber,
    'roots/0': LineJudgement,
    mechanism: ThresholdTable,
    evidence: EffectSizeClouds,
  },
  'illusory-truth': {
    concept: RepeatCard,
    'roots/0': FluencyPair,
    'roots/2': DrawTheCurve,
    manifestations: SameClaimHunt,
    evidence: PauseAndAsk,
  },
  'algorithmic-curation': {
    concept: SortTheFeed,
    'roots/0': GatekeeperDesk,
    mechanism: EngagementDial,
    evidence: ExposureOrEffect,
  },
};
