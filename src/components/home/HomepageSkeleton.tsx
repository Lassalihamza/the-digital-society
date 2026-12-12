export function HomepageSkeleton() {
  return (
    <div aria-busy="true" role="status" aria-label="Loading content">
      {/* Hero Skeleton */}
      <section className="tds-section-pad">
        <div className="tds-container grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="h-3.5 w-48 rounded-[var(--radius-badge)] bg-[var(--color-border)] tds-skeleton-pulse" />
            <div className="h-5 w-56 rounded-[var(--radius-badge)] bg-[var(--color-border)] tds-skeleton-pulse" />
            <div className="h-11 sm:h-14 w-full max-w-[540px] rounded-[var(--radius-button)] bg-[var(--color-border)] tds-skeleton-pulse" />
            <div className="h-11 sm:h-14 w-4/5 max-w-[440px] rounded-[var(--radius-button)] bg-[var(--color-border)] tds-skeleton-pulse" />
            <div className="h-5 w-full max-w-[520px] rounded-[var(--radius-badge)] bg-[var(--color-border)] tds-skeleton-pulse" />
          </div>

          <div className="lg:col-span-5 lg:row-span-2">
            <div className="rounded-[var(--radius-card)] bg-[var(--color-surface-muted)] border border-[var(--color-border)] p-4 sm:p-6">
              <div className="aspect-[380/260] w-full rounded-[var(--radius-button)] bg-[var(--color-border)] tds-skeleton-pulse" />
              <div className="mt-4 pt-3 border-t border-[var(--color-border)] flex justify-between">
                <div className="h-3 w-40 rounded-[var(--radius-badge)] bg-[var(--color-border)] tds-skeleton-pulse" />
                <div className="h-3 w-12 rounded-[var(--radius-badge)] bg-[var(--color-border)] tds-skeleton-pulse" />
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-wrap gap-3">
            <div className="h-[48px] w-44 rounded-[var(--radius-button)] bg-[var(--color-border)] tds-skeleton-pulse" />
            <div className="h-[48px] w-44 rounded-[var(--radius-button)] bg-[var(--color-border)] tds-skeleton-pulse" />
          </div>
        </div>
      </section>

      {/* Experiments Gallery Skeleton */}
      <section className="tds-section-pad border-t border-[var(--color-divider)]">
        <div className="tds-container">
          <div className="h-9 w-56 rounded-[var(--radius-button)] bg-[var(--color-border)] tds-skeleton-pulse mb-6" />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-8 rounded-[var(--radius-card)] bg-[var(--color-surface-muted)] border border-[var(--color-border)] p-5 md:p-7 space-y-4">
              <div className="flex justify-between">
                <div className="h-3.5 w-40 rounded-[var(--radius-badge)] bg-[var(--color-border)] tds-skeleton-pulse" />
                <div className="h-5 w-12 rounded-[var(--radius-badge)] bg-[var(--color-border)] tds-skeleton-pulse" />
              </div>
              <div className="h-8 w-56 rounded-[var(--radius-button)] bg-[var(--color-border)] tds-skeleton-pulse" />
              <div className="h-4 w-48 rounded-[var(--radius-badge)] bg-[var(--color-border)] tds-skeleton-pulse" />
              <div className="h-12 w-full rounded-[var(--radius-button)] bg-[var(--color-border)] tds-skeleton-pulse" />
              <div className="h-20 w-full rounded-[var(--radius-button)] bg-[var(--color-border)] tds-skeleton-pulse" />
              <div className="h-[48px] w-40 rounded-[var(--radius-button)] bg-[var(--color-border)] tds-skeleton-pulse" />
            </div>

            <div className="lg:col-span-4 rounded-[var(--radius-card)] bg-[var(--color-surface-muted)] border border-[var(--color-border)] p-5 md:p-7 space-y-4">
              <div className="flex justify-between">
                <div className="h-3.5 w-28 rounded-[var(--radius-badge)] bg-[var(--color-border)] tds-skeleton-pulse" />
                <div className="h-5 w-14 rounded-[var(--radius-badge)] bg-[var(--color-border)] tds-skeleton-pulse" />
              </div>
              <div className="h-7 w-40 rounded-[var(--radius-button)] bg-[var(--color-border)] tds-skeleton-pulse" />
              <div className="h-4 w-32 rounded-[var(--radius-badge)] bg-[var(--color-border)] tds-skeleton-pulse" />
              <div className="h-14 w-full rounded-[var(--radius-button)] bg-[var(--color-border)] tds-skeleton-pulse" />
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy Skeleton */}
      <section className="tds-section-pad border-t border-[var(--color-divider)]">
        <div className="tds-container">
          <div className="h-8 w-52 rounded-[var(--radius-button)] bg-[var(--color-border)] tds-skeleton-pulse mb-6" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[0, 1, 2].map((item) => (
              <div key={item} className="space-y-3">
                <div className="h-3.5 w-24 rounded-[var(--radius-badge)] bg-[var(--color-border)] tds-skeleton-pulse" />
                <div className="h-7 w-32 rounded-[var(--radius-button)] bg-[var(--color-border)] tds-skeleton-pulse" />
                <div className="h-10 w-full rounded-[var(--radius-button)] bg-[var(--color-border)] tds-skeleton-pulse" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
