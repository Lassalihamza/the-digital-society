import { useEffect, useRef } from 'react';
import { usePreferences } from '../../context/PreferencesContext';
import type { SpiralRun } from '../../engine/spiral/model';

const HEIGHT = 380;
const PAD = 20;

interface SpiralCanvasProps {
  run: SpiralRun;
  positions: Float32Array | null;
  step: number;
  selected: number | null;
  onSelect: (index: number) => void;
  ariaLabel: string;
}

/**
 * Circles hold view A, squares view B. Solid means speaking, hollow means
 * silent, so neither camp nor state depends on colour alone.
 */
export function SpiralCanvas({
  run,
  positions,
  step,
  selected,
  onSelect,
  ariaLabel,
}: SpiralCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { prefs } = usePreferences();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !positions) return;

    const draw = () => {
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      // Canvas cannot read CSS variables, so resolve the theme's tokens here.
      const css = getComputedStyle(document.documentElement);
      const token = (name: string) => css.getPropertyValue(name).trim();
      const COLOR_A = token('--color-primary');
      const COLOR_B = token('--color-info');
      const PAPER = token('--color-surface');
      const INK = token('--color-text-primary');
      const width = canvas.clientWidth;
      const ratio = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(HEIGHT * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      ctx.clearRect(0, 0, width, HEIGHT);

      const n = run.minority.length;
      const px = (i: number) => PAD + positions[i * 2] * (width - PAD * 2);
      const py = (i: number) => PAD + positions[i * 2 + 1] * (HEIGHT - PAD * 2);
      const offset = step * n;
      const radius = width < 420 ? 5 : 6.5;

      ctx.lineWidth = 1;
      ctx.strokeStyle = token('--viz-default-edge');
      ctx.beginPath();
      ctx.globalAlpha = 0.45;
      for (let i = 0; i < n; i += 1) {
        for (const j of run.neighbours[i]) {
          if (j <= i) continue;
          ctx.moveTo(px(i), py(i));
          ctx.lineTo(px(j), py(j));
        }
      }
      ctx.stroke();
      ctx.globalAlpha = 1;

      if (selected !== null) {
        ctx.strokeStyle = INK;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        for (const j of run.neighbours[selected]) {
          ctx.moveTo(px(selected), py(selected));
          ctx.lineTo(px(j), py(j));
        }
        ctx.stroke();
      }

      for (let i = 0; i < n; i += 1) {
        const isA = run.minority[i] === 1;
        const speaks = run.speaking[offset + i] === 1;
        ctx.beginPath();
        if (isA) ctx.arc(px(i), py(i), radius, 0, Math.PI * 2);
        else
          ctx.rect(
            px(i) - radius * 0.88,
            py(i) - radius * 0.88,
            radius * 1.76,
            radius * 1.76,
          );
        ctx.fillStyle = speaks ? (isA ? COLOR_A : COLOR_B) : PAPER;
        ctx.fill();
        ctx.lineWidth = speaks ? 1.5 : 1.25;
        ctx.strokeStyle = speaks ? PAPER : isA ? COLOR_A : COLOR_B;
        ctx.stroke();
      }

      if (selected !== null) {
        ctx.beginPath();
        ctx.arc(px(selected), py(selected), radius + 6, 0, Math.PI * 2);
        ctx.lineWidth = 2.5;
        ctx.strokeStyle = INK;
        ctx.stroke();
      }
    };

    draw();
    const observer = new ResizeObserver(draw);
    observer.observe(canvas);
    return () => observer.disconnect();
  }, [run, positions, step, selected, prefs.theme]);

  return (
    <canvas
      ref={canvasRef}
      role="img"
      aria-label={ariaLabel}
      style={{ height: HEIGHT }}
      className="tds-dot-plate block w-full cursor-pointer rounded-[var(--radius-button)]"
      onClick={(event) => {
        if (!positions) return;
        const box = event.currentTarget.getBoundingClientRect();
        let best = -1;
        let bestDistance = 26;
        for (let i = 0; i < run.minority.length; i += 1) {
          const distance = Math.hypot(
            PAD + positions[i * 2] * (box.width - PAD * 2) -
              (event.clientX - box.left),
            PAD + positions[i * 2 + 1] * (HEIGHT - PAD * 2) -
              (event.clientY - box.top),
          );
          if (distance < bestDistance) {
            best = i;
            bestDistance = distance;
          }
        }
        if (best >= 0) onSelect(best);
      }}
    />
  );
}
