import { useState } from 'react';
import { usePlatform } from '../../../context/PlatformContext';
import { SMALL_TOWN_EDGES, SMALL_TOWN_SIZE, fooledBy } from '../../../engine/reading';
import { FigureShape } from '../../common/Figure';
import { ReadingFigure, ShareBar, Verdict } from './ReadingFigure';

const BUDGET = 3;
const OUTSIDERS = SMALL_TOWN_SIZE - BUDGET;

const PLACE = Array.from({ length: SMALL_TOWN_SIZE }, (_, i) => {
  if (i < 3) {
    // Each hub sits between the two arcs of people who follow it.
    const angle = -Math.PI / 2 + ((i * 4 + 1.5 - 2) * Math.PI) / 6;
    return { x: 180 + 62 * Math.cos(angle), y: 168 + 54 * Math.sin(angle) };
  }
  const angle = -Math.PI / 2 + ((i - 3) * Math.PI) / 6;
  return { x: 180 + 146 * Math.cos(angle), y: 168 + 126 * Math.sin(angle) };
});

/** Three voices, one goal: make a minority look like everyone. */
export function TrendMaker() {
  const { language } = usePlatform();
  const isRtl = language === 'ar';
  const [voices, setVoices] = useState<ReadonlySet<number>>(() => new Set());
  const fooled = fooledBy(voices);
  const full = voices.size === BUDGET;
  const perfect = full && fooled.length === OUTSIDERS;

  const toggle = (id: number) =>
    setVoices((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else if (next.size < BUDGET) next.add(id);
      return next;
    });

  let verdict = isRtl
    ? `بقي لك ${BUDGET - voices.size} من ${BUDGET} أصوات. اضغط شخصاً ليبدأ بنشر الوسم.`
    : `You have ${BUDGET - voices.size} of ${BUDGET} voices left. Tap a person to start them posting the hashtag.`;
  if (perfect) {
    verdict = isRtl
      ? 'ثلاثة من خمسة عشر، ومع ذلك يرى كل الباقين أن معظم من حولهم ينشرون الوسم. لم تغيّر عدد الأصوات، بل مواقعها.'
      : 'Three out of fifteen, yet everyone else sees most of their contacts posting it. You did not add voices; you moved them.';
  } else if (full) {
    verdict = isRtl
      ? `انخدع ${fooled.length} من ${OUTSIDERS}. اسحب صوتاً بالضغط عليه وضعه عند شخص أكثر خطوطاً.`
      : `${fooled.length} of ${OUTSIDERS} are fooled. Tap a voice to take it back, then give it to someone with more lines.`;
  }

  return (
    <ReadingFigure
      id="majority/trend-maker"
      title={isRtl ? 'اصنع «ترنداً» بثلاثة أصوات' : 'Manufacture a trend with three voices'}
      prompt={
        isRtl
          ? 'اختر ثلاثة أشخاص ينشرون الوسم نفسه، بحيث يظن أكبر عدد من الآخرين أن الجميع ينشره.'
          : 'Choose three people to post the same hashtag so that as many others as possible think everybody is.'
      }
      source={
        isRtl
          ? 'شبكة مصغّرة من 15 شخصاً صمّمناها لهذا التمرين. شبكة المئة شخص في المختبر.'
          : 'A 15-person network drawn for this exercise. The 100-person network is in the lab.'
      }
      done={perfect}
    >
      <div className="grid items-center gap-5 md:grid-cols-[1.35fr_1fr]">
        <svg viewBox="0 0 360 336" className="mx-auto block w-full max-w-[440px]">
          <g stroke="var(--viz-default-edge)" strokeWidth={1.5}>
            {SMALL_TOWN_EDGES.map(([a, b]) => {
              const live = voices.has(a) || voices.has(b);
              return (
                <line
                  key={`${a}-${b}`}
                  x1={PLACE[a].x}
                  y1={PLACE[a].y}
                  x2={PLACE[b].x}
                  y2={PLACE[b].y}
                  stroke={live ? 'var(--color-primary)' : undefined}
                  strokeOpacity={live ? 0.75 : 1}
                />
              );
            })}
          </g>
          {PLACE.map((place, id) => {
            const on = voices.has(id);
            const isFooled = fooled.includes(id);
            const state = on
              ? isRtl ? 'ينشر' : 'posting'
              : isFooled
                ? isRtl ? 'يرى أغلبية' : 'sees a majority'
                : isRtl ? 'هادئ' : 'quiet';
            return (
              <g
                key={id}
                role="button"
                tabIndex={0}
                aria-pressed={on}
                aria-label={`${isRtl ? 'شخص' : 'Person'} ${id + 1}: ${state}`}
                className="cursor-pointer outline-none [&:focus-visible>circle:first-child]:stroke-[var(--color-focus)]"
                onClick={() => toggle(id)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    toggle(id);
                  }
                }}
              >
                <circle cx={place.x} cy={place.y} r={25} fill="var(--color-surface)" strokeWidth={2.5} />
                {isFooled && (
                  <circle
                    key="ring"
                    className="tds-pop"
                    cx={place.x}
                    cy={place.y}
                    r={23}
                    fill="none"
                    stroke="var(--viz-local-majority-ring)"
                    strokeWidth={3}
                    strokeDasharray="5 3"
                  />
                )}
                <FigureShape
                  x={place.x}
                  y={place.y}
                  scale={id < 3 ? 0.68 : 0.56}
                  fill={on ? 'var(--viz-active-node)' : undefined}
                />
              </g>
            );
          })}
        </svg>
        <div className="space-y-4">
          <ShareBar
            label={isRtl ? 'ينشرون فعلاً' : 'Actually posting'}
            value={(voices.size / SMALL_TOWN_SIZE) * 100}
            color="var(--viz-active-node)"
          />
          <ShareBar
            label={isRtl ? 'من الباقين، يرونه أغلبية' : 'Of the rest, see a majority'}
            value={(fooled.length / (SMALL_TOWN_SIZE - voices.size)) * 100}
            color="var(--viz-local-majority-ring)"
          />
          <Verdict>{verdict}</Verdict>
        </div>
      </div>
    </ReadingFigure>
  );
}
