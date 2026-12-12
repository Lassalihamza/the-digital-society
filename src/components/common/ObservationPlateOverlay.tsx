interface ObservationPlateOverlayProps {
  plateLabel?: string;
}

export function ObservationPlateOverlay({
  plateLabel,
}: ObservationPlateOverlayProps) {
  return (
    <div
      aria-hidden="true"
      dir="ltr"
      className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
    >
      {/* Top-Left Registration Mark */}
      <span className="absolute top-[10px] left-[10px] w-[10px] h-[10px] border-t border-l border-[var(--viz-default-edge)]" />
      {/* Top-Right Registration Mark */}
      <span className="absolute top-[10px] right-[10px] w-[10px] h-[10px] border-t border-r border-[var(--viz-default-edge)]" />
      {/* Bottom-Left Registration Mark */}
      <span className="absolute bottom-[10px] left-[10px] w-[10px] h-[10px] border-b border-l border-[var(--viz-default-edge)]" />
      {/* Bottom-Right Registration Mark */}
      <span className="absolute bottom-[10px] right-[10px] w-[10px] h-[10px] border-b border-r border-[var(--viz-default-edge)]" />

      {/* Quiet Editorial Figure Stamp */}
      {plateLabel && (
        <span className="absolute bottom-[8px] left-[26px] tds-font-mono text-[11px] leading-[1.2] tracking-[0.03em] text-[var(--color-text-muted)]">
          {plateLabel}
        </span>
      )}
    </div>
  );
}
