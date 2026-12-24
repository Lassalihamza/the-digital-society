import type { ReactNode } from 'react';
import { BidiText } from './BidiText';

interface EditorialPageHeaderProps {
  kicker: string;
  title: string;
  subtitle: string;
  isRtl: boolean;
  leadingIcon?: ReactNode;
}

export function EditorialPageHeader({
  kicker,
  title,
  subtitle,
  isRtl,
  leadingIcon,
}: EditorialPageHeaderProps) {
  return (
    <header className="space-y-2 border-b border-[var(--color-divider)] pb-6">
      <div className="flex items-center gap-2">
        {leadingIcon}
        <p className="tds-font-mono text-[12px] font-semibold tracking-[0.06em] text-[var(--color-primary)] text-start">
          <BidiText text={kicker} isRtl={isRtl} />
        </p>
      </div>
      <h1 className="tds-font-display tds-type-h1 text-[var(--color-text-primary)]">
        {title}
      </h1>
      <p className="tds-type-body-lg max-w-[66ch] text-[var(--color-text-secondary)]">
        <BidiText text={subtitle} isRtl={isRtl} />
      </p>
    </header>
  );
}
