import { useEffect } from 'react';
import { usePreferences } from '../../context/PreferencesContext';

/** Lights the paragraph nearest to comfortable reading height. */
export function useSpotlight(content: unknown) {
  const { prefs } = usePreferences();

  useEffect(() => {
    if (!prefs.spotlight) return;
    const paragraphs = [...document.querySelectorAll<HTMLElement>('.tds-spot')];
    let frame = 0;
    const light = () => {
      frame = 0;
      const line = window.innerHeight * 0.4;
      let best: HTMLElement | undefined;
      let bestDistance = Infinity;
      for (const paragraph of paragraphs) {
        const { top, bottom } = paragraph.getBoundingClientRect();
        const distance = top > line ? top - line : bottom < line ? line - bottom : 0;
        if (distance < bestDistance) {
          best = paragraph;
          bestDistance = distance;
        }
      }
      for (const paragraph of paragraphs) {
        paragraph.dataset.lit = String(paragraph === best);
      }
    };
    const schedule = () => {
      if (frame === 0) frame = window.requestAnimationFrame(light);
    };
    light();
    window.addEventListener('scroll', schedule, { passive: true });
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
    };
  }, [prefs.spotlight, content]);
}
