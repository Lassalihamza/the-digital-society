export type Language = 'ar' | 'en';

export type PlatformRoute =
  | 'home'
  | 'exp01-theory'
  | 'exp01-discover'
  | 'exp01-explore'
  | 'exp01-investigate'
  | 'exp01-applied'
  | 'exp02-theory'
  | 'exp02-lab'
  | 'exp02-applied'
  | 'exp03-theory'
  | 'exp03-lab'
  | 'exp03-applied'
  | 'exp04-theory'
  | 'exp04-lab'
  | 'exp04-applied'
  | 'references'
  | 'about'
  | 'terms'
  | 'privacy';

export type PageStatus = 'loading' | 'ready' | 'error';

export type ExperimentStatus = 'live' | 'coming-soon';

export interface ExperimentMeta {
  id: string;
  number: string;
  status: ExperimentStatus;
  route?: PlatformRoute;
}
