import type { PhenomenonId } from '../../types/phenomenon';
import { FigureShape, YouShape } from './Figure';

const MOVE = { transition: 'transform 620ms cubic-bezier(0.22, 1, 0.36, 1), opacity 500ms ease-out' };

function MajorityScene({ active }: { active: boolean }) {
  const people = [34, 84, 236, 286];
  return (
    <>
      {[...people, 134, 186].map((x, i) => (
        <line
          key={x}
          x1={160}
          y1={50}
          x2={x}
          y2={112}
          stroke={active ? 'var(--color-primary)' : 'var(--viz-default-edge)'}
          strokeWidth={active ? 2.4 : 1.4}
          style={{ transition: `stroke 400ms ${i * 60}ms, stroke-width 400ms ${i * 60}ms` }}
        />
      ))}
      <circle cx={160} cy={46} r={34} fill="var(--color-surface-muted)" />
      <FigureShape x={160} y={48} scale={0.95} fill="var(--color-primary)" />
      {[...people, 134].map((x, i) => (
        <g key={x}>
          <circle
            cx={x}
            cy={114}
            r={23}
            fill="var(--color-surface-muted)"
            stroke="var(--viz-local-majority-ring)"
            strokeWidth={3}
            strokeDasharray="5 3"
            strokeOpacity={active ? 1 : 0}
            style={{ transition: `stroke-opacity 400ms ${120 + i * 70}ms` }}
          />
          <FigureShape x={x} y={114} scale={0.58} />
        </g>
      ))}
      <circle cx={186} cy={114} r={23} fill="var(--color-surface-muted)" stroke="var(--viz-local-majority-ring)" strokeWidth={3} strokeDasharray="5 3" strokeOpacity={active ? 1 : 0} style={{ transition: 'stroke-opacity 400ms 460ms' }} />
      <YouShape x={186} y={114} scale={0.58} />
    </>
  );
}

function SilenceScene({ active }: { active: boolean }) {
  return (
    <>
      {[30, 73, 117, 160, 203, 247, 290].map((x, i) => {
        const vocal = i === 2 || i === 3;
        const quiet = active && !vocal;
        return (
          <g key={x}>
            <g
              opacity={quiet ? 0.45 : 1}
              style={{ transition: `opacity 420ms ${Math.abs(i - 2.5) * 110}ms` }}
            >
              {i === 5 ? (
                <YouShape x={x} y={98} scale={0.95} />
              ) : (
                <FigureShape x={x} y={98} scale={0.95} fill={vocal ? 'var(--color-primary)' : 'var(--color-info)'} />
              )}
            </g>
            <g
              opacity={quiet ? 0 : 1}
              style={{ transition: `opacity 300ms ${Math.abs(i - 2.5) * 110}ms` }}
            >
              <path
                d={`M ${x - 15} 20 h 30 a 5 5 0 0 1 5 5 v 16 a 5 5 0 0 1 -5 5 h -11 l -4 7 l -4 -7 h -11 a 5 5 0 0 1 -5 -5 v -16 a 5 5 0 0 1 5 -5 z`}
                fill="var(--color-surface)"
                stroke={vocal ? 'var(--color-primary)' : 'var(--color-info)'}
                strokeWidth={2}
              />
              <path d={`M ${x - 11} 29 h 22 M ${x - 11} 37 h 13`} stroke={vocal ? 'var(--color-primary)' : 'var(--color-info)'} strokeWidth={2.4} strokeLinecap="round" />
            </g>
          </g>
        );
      })}
    </>
  );
}

function Post({ hot = false }: { hot?: boolean }) {
  return (
    <>
      <rect width={150} height={34} rx={6} fill="var(--color-surface)" stroke={hot ? 'var(--color-primary)' : 'var(--color-border)'} strokeWidth={hot ? 2.4 : 1.5} />
      <circle cx={18} cy={17} r={8} fill={hot ? 'var(--color-primary)' : 'var(--viz-default-edge)'} />
      <path d="M 36 13 h 96 M 36 22 h 62" stroke={hot ? 'var(--color-primary)' : 'var(--viz-default-edge)'} strokeWidth={3.4} strokeLinecap="round" />
    </>
  );
}

function TruthScene({ active }: { active: boolean }) {
  return (
    <>
      {[3, 2, 1, 0].map((depth) => (
        <g
          key={depth}
          opacity={depth === 0 || active ? 1 : 0}
          style={{
            ...MOVE,
            transitionDelay: `${depth * 110}ms`,
            transform: active
              ? `translate(${34 + depth * 17}px, ${84 - depth * 21}px)`
              : 'translate(34px, 62px)',
          }}
        >
          <Post hot={depth === 0} />
        </g>
      ))}
      <g style={{ ...MOVE, transform: active ? 'translate(276px, 98px)' : 'translate(284px, 98px)' }}>
        <YouShape scale={1.1} />
      </g>
      <path
        d="M 258 34 l 8 9 l 16 -19"
        fill="none"
        stroke="var(--color-ochre)"
        strokeWidth={6}
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity={active ? 1 : 0}
        style={{ transition: 'opacity 400ms 520ms' }}
      />
    </>
  );
}

function CurationScene({ active }: { active: boolean }) {
  // The heated post starts last and ends first; the others make room.
  const rows = [0, 1, 2, 3];
  return (
    <>
      <rect x={76} y={-20} width={168} height={138} rx={14} fill="var(--color-surface-muted)" stroke="var(--color-text-primary)" strokeWidth={3} />
      {rows.map((row) => {
        const hot = row === 3;
        const place = active ? (hot ? 0 : row + 1) : row;
        return (
          <g
            key={row}
            opacity={place === 3 ? 0.4 : 1}
            style={{ ...MOVE, transform: `translate(85px, ${4 + place * 39}px)` }}
          >
            <Post hot={hot} />
          </g>
        );
      })}
    </>
  );
}

const SCENES: Record<PhenomenonId, typeof MajorityScene> = {
  'majority-illusion': MajorityScene,
  'spiral-of-silence': SilenceScene,
  'illusory-truth': TruthScene,
  'algorithmic-curation': CurationScene,
};

/** Each study's idea as a two-state picture: `active` plays the change. */
export function StudyScene({
  id,
  active,
  className = '',
}: {
  id: PhenomenonId;
  active: boolean;
  className?: string;
}) {
  const Scene = SCENES[id];
  return (
    <svg viewBox="0 0 320 156" aria-hidden="true" className={`block w-full ${className}`}>
      <Scene active={active} />
    </svg>
  );
}
