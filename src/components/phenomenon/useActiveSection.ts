import { useEffect, useState } from 'react';

/** How far down the viewport a heading counts as "reached". */
const READING_LINE = 200;

/** The section being read: the last one whose top has passed the reading line. */
export function useActiveSection<Id extends string>(
  ids: readonly Id[],
  elementPrefix: string,
): Id {
  const [active, setActive] = useState<Id>(ids[0]);
  const key = ids.join('|');

  useEffect(() => {
    const sections = key.split('|') as Id[];
    let frame = 0;
    const update = () => {
      frame = 0;
      let current = sections[0];
      for (const id of sections) {
        const top = document.getElementById(`${elementPrefix}${id}`)?.getBoundingClientRect().top;
        if (top !== undefined && top <= READING_LINE) current = id;
      }
      setActive(current);
    };
    const schedule = () => {
      if (frame === 0) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [key, elementPrefix]);

  return active;
}
