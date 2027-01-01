import { memo, useId, useRef, useState, type PointerEvent } from 'react';
import { Move } from 'lucide-react';
import { usePlatform } from '../../context/PlatformContext';
import { FigureShape, YouShape } from '../common/Figure';

const COLUMNS = 12;
const ROWS = 8;
const CELL_W = 40;
const CELL_H = 47;
const WIDTH = COLUMNS * CELL_W;
const HEIGHT = ROWS * CELL_H;
const PHONE = { w: 128, h: 198 };

/** One loud corner and a few scattered voices: 19 people out of 96. */
const LOUD = new Set([
  7, 8, 9, 19, 20, 21, 31, 32, 33, 43, 45, 27, 15, 2, 51, 72, 78, 89, 94,
]);
const YOU = 62;
const PEOPLE = Array.from({ length: COLUMNS * ROWS }, (_, i) => ({
  id: i,
  x: (i % COLUMNS) * CELL_W + CELL_W / 2 + (Math.floor(i / COLUMNS) % 2 ? 5 : -5),
  y: Math.floor(i / COLUMNS) * CELL_H + CELL_H / 2 + 2,
}));
const SOCIETY = Math.round((LOUD.size / PEOPLE.length) * 100);

const Crowd = memo(function Crowd() {
  return (
    <>
      {PEOPLE.map((person) =>
        person.id === YOU ? (
          <YouShape key={person.id} x={person.x} y={person.y} scale={0.68} />
        ) : (
          <FigureShape
            key={person.id}
            x={person.x}
            y={person.y}
            scale={0.62}
            fill={LOUD.has(person.id) ? 'var(--viz-active-node)' : undefined}
          />
        ),
      )}
    </>
  );
});

/** The platform's whole argument in one gesture: move the window, not the society. */
export function WindowHero() {
  const { language } = usePlatform();
  const isRtl = language === 'ar';
  const clipId = useId();
  const svgRef = useRef<SVGSVGElement | null>(null);
  const gripRef = useRef<{ dx: number; dy: number } | null>(null);
  const [spot, setSpot] = useState({ x: 176, y: 150 });
  const [touched, setTouched] = useState(false);

  const inside = PEOPLE.filter(
    (p) =>
      Math.abs(p.x - spot.x) < PHONE.w / 2 - 4 && Math.abs(p.y - spot.y) < PHONE.h / 2 - 8,
  );
  const screen = Math.round(
    (inside.filter((p) => LOUD.has(p.id)).length / Math.max(1, inside.length)) * 100,
  );

  const moveTo = (x: number, y: number) => {
    setTouched(true);
    setSpot({
      x: Math.min(WIDTH - PHONE.w / 2 - 4, Math.max(PHONE.w / 2 + 4, x)),
      y: Math.min(HEIGHT - PHONE.h / 2 - 2, Math.max(PHONE.h / 2 + 2, y)),
    });
  };
  const toUnits = (event: { clientX: number; clientY: number }) => {
    const box = (svgRef.current as SVGSVGElement).getBoundingClientRect();
    return {
      x: ((event.clientX - box.left) / box.width) * WIDTH,
      y: ((event.clientY - box.top) / box.height) * HEIGHT,
    };
  };
  const handleGrab = (event: PointerEvent<SVGGElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    const at = toUnits(event);
    gripRef.current = { dx: at.x - spot.x, dy: at.y - spot.y };
  };

  let reading = isRtl
    ? 'اسحب الهاتف فوق المجتمع. الناس لا يتغيّرون، لكن شاشتك تتغيّر.'
    : 'Drag the phone across the crowd. The people never change; your screen does.';
  if (touched) {
    if (screen >= 50) {
      reading = isRtl
        ? 'من هنا يبدو أن معظم الناس من هذا الرأي.'
        : 'From here it looks as if most people hold this view.';
    } else if (screen <= 8) {
      reading = isRtl ? 'من هنا يكاد الرأي لا يُرى.' : 'From here the view is almost invisible.';
    } else {
      reading = isRtl
        ? 'صورة أخرى، من المجتمع نفسه.'
        : 'Another picture, from the same society.';
    }
  }

  return (
    <figure className="m-0">
      <svg
        ref={svgRef}
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        className="block w-full select-none"
        onClick={(event) => {
          const at = toUnits(event);
          // A tap outside the phone brings the phone there.
          if (Math.abs(at.x - spot.x) > PHONE.w / 2 || Math.abs(at.y - spot.y) > PHONE.h / 2) {
            moveTo(at.x, at.y);
          }
        }}
      >
        <clipPath id={clipId}>
          <rect x={spot.x - PHONE.w / 2} y={spot.y - PHONE.h / 2} width={PHONE.w} height={PHONE.h} rx={16} />
        </clipPath>
        <g opacity={0.3}>
          <Crowd />
        </g>
        <g clipPath={`url(#${clipId})`}>
          <rect width={WIDTH} height={HEIGHT} fill="var(--color-surface)" />
          <Crowd />
        </g>
        <g
          role="group"
          tabIndex={0}
          aria-label={
            isRtl
              ? 'نافذة الهاتف. حرّكها بمفاتيح الأسهم.'
              : 'Phone window. Move it with the arrow keys.'
          }
          className="cursor-grab touch-none outline-none active:cursor-grabbing [&:focus-visible>rect:first-child]:stroke-[var(--color-focus)]"
          onPointerDown={handleGrab}
          onPointerMove={(event) => {
            if (!gripRef.current || event.buttons === 0) return;
            const at = toUnits(event);
            moveTo(at.x - gripRef.current.dx, at.y - gripRef.current.dy);
          }}
          onPointerUp={() => {
            gripRef.current = null;
          }}
          onKeyDown={(event) => {
            const step = {
              ArrowLeft: [-CELL_W, 0],
              ArrowRight: [CELL_W, 0],
              ArrowUp: [0, -CELL_H],
              ArrowDown: [0, CELL_H],
            }[event.key];
            if (!step) return;
            event.preventDefault();
            moveTo(spot.x + step[0], spot.y + step[1]);
          }}
        >
          <rect
            x={spot.x - PHONE.w / 2}
            y={spot.y - PHONE.h / 2}
            width={PHONE.w}
            height={PHONE.h}
            rx={16}
            fill="transparent"
            stroke="var(--color-text-primary)"
            strokeWidth={6}
          />
          <rect x={spot.x - 17} y={spot.y - PHONE.h / 2 + 2} width={34} height={7} rx={3.5} fill="var(--color-text-primary)" />
          <circle cx={spot.x} cy={spot.y + PHONE.h / 2} r={19} fill="var(--color-text-primary)" />
          <Move x={spot.x - 10} y={spot.y + PHONE.h / 2 - 10} width={20} height={20} color="var(--color-surface)" />
        </g>
      </svg>
      <figcaption className="mt-7">
        <div className="flex items-end gap-6" aria-live="polite">
          <p className="flex flex-col">
            <bdi dir="ltr" className="tds-font-mono tds-tabular-nums text-[40px] font-semibold leading-none text-[var(--color-primary)] sm:text-[48px]">
              {screen}%
            </bdi>
            <span className="mt-1.5 text-[14px] text-[var(--color-text-secondary)]">
              {isRtl ? 'على شاشتك' : 'on your screen'}
            </span>
          </p>
          <p className="flex flex-col">
            <bdi dir="ltr" className="tds-font-mono tds-tabular-nums text-[24px] font-semibold leading-none text-[var(--color-text-secondary)] sm:text-[28px]">
              {SOCIETY}%
            </bdi>
            <span className="mt-1.5 text-[14px] text-[var(--color-text-secondary)]">
              {isRtl ? 'في المجتمع' : 'in the society'}
            </span>
          </p>
        </div>
        <p className="mt-3 min-h-[3.2em] text-[15px] leading-[1.6] text-[var(--color-text-primary)]">
          {reading}
        </p>
      </figcaption>
    </figure>
  );
}
