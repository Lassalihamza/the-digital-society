/** True when the system asks for less motion, or the reader chose calm motion. */
export function prefersCalmMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return (
    document.documentElement.dataset.motion === 'calm' ||
    Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)
  );
}

export function scrollBehavior(): ScrollBehavior {
  return prefersCalmMotion() ? 'auto' : 'smooth';
}
