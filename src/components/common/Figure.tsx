import {
  usePreferences,
  type FigureLook,
  type FigureTone,
} from '../../context/PreferencesContext';

const BODY =
  'M -6 -15 C -11 -15 -13 -12 -13 -7 L -13 7 C -13 9.5 -10.5 10 -8.5 9.5 L -7.5 9 L -7.2 28 C -7.2 30.5 -2.2 30.5 -2.2 28 L -1.8 13 Q 0 11.5 1.8 13 L 2.2 28 C 2.2 30.5 7.2 30.5 7.2 28 L 7.5 9 L 8.5 9.5 C 10.5 10 13 9.5 13 7 L 13 -7 C 13 -12 11 -15 6 -15 Q 0 -13.5 -6 -15 Z';

export const TONE_VAR: Record<FigureTone, string> = {
  primary: 'var(--color-primary)',
  secondary: 'var(--color-secondary)',
  info: 'var(--color-info)',
  warning: 'var(--color-ochre)',
  plum: 'var(--figure-plum)',
};

interface FigureShapeProps {
  x?: number;
  y?: number;
  scale?: number;
  fill?: string;
  /** Hollow figures are silent: shape carries the state, not colour alone. */
  hollow?: boolean;
  look?: FigureLook;
  ink?: string;
}

/** One person, drawn in SVG user units (about 26 wide and 61 tall at scale 1). */
export function FigureShape({
  x = 0,
  y = 0,
  scale = 1,
  fill = 'var(--viz-inactive-node)',
  hollow = false,
  look = 'plain',
  ink = 'var(--color-text-primary)',
}: FigureShapeProps) {
  const paint = hollow ? 'var(--color-surface)' : fill;
  const line = hollow ? fill : ink;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d={BODY} fill={paint} stroke={line} strokeWidth={1.8} strokeLinejoin="round" />
      {look === 'hijab' && (
        <path
          d="M -10 -24 C -10 -35 10 -35 10 -24 C 10 -18 12 -14 11 -10 C 5 -6 -5 -6 -11 -10 C -12 -14 -10 -18 -10 -24 Z"
          fill={ink}
        />
      )}
      <circle
        cx={0}
        cy={look === 'hijab' ? -23 : -23.5}
        r={look === 'hijab' ? 5.2 : 6.8}
        fill={look === 'hijab' ? 'var(--color-surface)' : paint}
        stroke={line}
        strokeWidth={1.8}
      />
      {look === 'glasses' && (
        <g fill="none" stroke="var(--color-surface)" strokeWidth={1.3}>
          <circle cx={-2.9} cy={-24} r={2.1} />
          <circle cx={2.9} cy={-24} r={2.1} />
          <path d="M -0.8 -24 h 1.6" />
        </g>
      )}
      {look === 'cap' && (
        <path d="M -7.6 -25.5 C -7.6 -34 7.6 -34 7.6 -25.5 L 13 -25.5 L 13 -23.8 L -7.6 -23.8 Z" fill={ink} />
      )}
      {look === 'curls' && (
        <g fill={ink}>
          <circle cx={-6} cy={-27} r={3.6} />
          <circle cx={-2} cy={-31} r={3.8} />
          <circle cx={3} cy={-31} r={3.8} />
          <circle cx={6.5} cy={-27} r={3.6} />
        </g>
      )}
      {look === 'headphones' && (
        <g>
          <path d="M -8 -23 C -8 -35 8 -35 8 -23" fill="none" stroke={ink} strokeWidth={2.4} />
          <rect x={-10.5} y={-26} width={4.4} height={7} rx={2} fill={ink} />
          <rect x={6.1} y={-26} width={4.4} height={7} rx={2} fill={ink} />
        </g>
      )}
    </g>
  );
}

/** The reader's own figure, as chosen in the preference sheet. */
export function YouShape(props: Omit<FigureShapeProps, 'look' | 'fill'>) {
  const { prefs } = usePreferences();
  return <FigureShape {...props} look={prefs.look} fill={TONE_VAR[prefs.tone]} />;
}
