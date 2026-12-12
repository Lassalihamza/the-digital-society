import { useEffect, useRef, useState } from 'react';

interface AnimatedNumberProps {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  showPlusSign?: boolean;
  durationMs?: number;
  className?: string;
}

function cubicBezierEaseOut(t: number): number {
  // Smooth cubic-bezier(0.22, 1, 0.36, 1) ease-out curve approximation
  return 1 - Math.pow(1 - t, 3.2);
}

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function AnimatedNumber({
  value,
  decimals = 0,
  prefix = '',
  suffix = '',
  showPlusSign = false,
  durationMs = 360,
  className = '',
}: AnimatedNumberProps) {
  const safeTarget = Number.isFinite(value) ? value : 0;
  const [displayValue, setDisplayValue] = useState<number>(safeTarget);
  const currentRef = useRef<number>(safeTarget);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }

    const from = currentRef.current;
    const to = safeTarget;

    if (
      Math.abs(to - from) < 1e-6 ||
      prefersReducedMotion() ||
      typeof window === 'undefined'
    ) {
      currentRef.current = to;
      setDisplayValue(to);
      return;
    }

    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / durationMs);
      const eased = cubicBezierEaseOut(progress);
      const next = from + (to - from) * eased;
      currentRef.current = next;
      setDisplayValue(next);

      if (progress < 1) {
        rafRef.current = window.requestAnimationFrame(step);
      } else {
        currentRef.current = to;
        setDisplayValue(to);
        rafRef.current = null;
      }
    };

    rafRef.current = window.requestAnimationFrame(step);

    return () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [safeTarget, durationMs]);

  const rounded = Number(displayValue.toFixed(decimals));
  const normalizedZero = Math.abs(rounded) < 1e-9 ? 0 : rounded;
  const formattedNumber = normalizedZero.toFixed(decimals);
  const signPrefix =
    showPlusSign && normalizedZero > 0 ? '+' : '';

  return (
    <span
      dir="ltr"
      className={`tds-font-mono tds-tabular-nums inline-block ${className}`}
    >
      {prefix}
      {signPrefix}
      {formattedNumber}
      {suffix}
    </span>
  );
}
