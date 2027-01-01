import { useState } from 'react';
import { createPortal } from 'react-dom';
import { ChevronDown, ChevronUp, List } from 'lucide-react';
import { usePlatform } from '../../context/PlatformContext';

interface DockItem {
  id: string;
  number: string;
  label: string;
}

interface ReadingDockProps {
  items: readonly DockItem[];
  activeId: string;
  label: string;
  onJump: (id: string) => void;
}

/** Phone and tablet outline, kept in thumb reach instead of at the top of the page. */
export function ReadingDock({ items, activeId, label, onJump }: ReadingDockProps) {
  const { language } = usePlatform();
  const [open, setOpen] = useState(false);
  const isRtl = language === 'ar';
  const index = Math.max(0, items.findIndex((item) => item.id === activeId));
  const current = items[index];
  const step =
    'inline-flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center text-[var(--color-text-primary)] disabled:cursor-default disabled:opacity-30';

  const jump = (id: string) => {
    setOpen(false);
    onJump(id);
  };

  return createPortal(
    <nav
      aria-label={label}
      data-reading-dock
      className="fixed inset-x-3 bottom-[max(12px,env(safe-area-inset-bottom))] z-30 mx-auto max-w-[480px] overflow-hidden rounded-[12px] border border-[var(--color-border)] bg-[var(--color-surface)] shadow-[var(--shadow-modal)] lg:hidden"
      onKeyDown={(event) => {
        if (event.key === 'Escape') setOpen(false);
      }}
    >
      {open && (
        <ol className="max-h-[50dvh] overflow-y-auto border-b border-[var(--color-divider)] p-1.5">
          {items.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => jump(item.id)}
                aria-current={item.id === current.id ? 'location' : undefined}
                className={`flex min-h-12 w-full cursor-pointer items-center gap-3 rounded-[8px] px-3 text-start text-[15px] ${
                  item.id === current.id
                    ? 'bg-[var(--color-primary-soft)] font-semibold text-[var(--color-primary)]'
                    : 'text-[var(--color-text-primary)]'
                }`}
              >
                <span dir="ltr" className="tds-font-mono text-[13px]">
                  {item.number}
                </span>
                {item.label}
              </button>
            </li>
          ))}
        </ol>
      )}
      <div className="flex items-center">
        <button
          type="button"
          className={step}
          disabled={index === 0}
          onClick={() => jump(items[index - 1].id)}
          aria-label={isRtl ? 'القسم السابق' : 'Previous section'}
        >
          <ChevronUp size={20} aria-hidden="true" />
        </button>
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
          className="flex h-12 min-w-0 flex-1 cursor-pointer items-center justify-center gap-2 text-[14px] font-medium text-[var(--color-text-primary)]"
        >
          <List size={16} aria-hidden="true" className="shrink-0" />
          <span className="truncate">{current.label}</span>
          <span dir="ltr" className="tds-font-mono tds-tabular-nums shrink-0 text-[13px] text-[var(--color-text-secondary)]">
            {index + 1}/{items.length}
          </span>
        </button>
        <button
          type="button"
          className={step}
          disabled={index === items.length - 1}
          onClick={() => jump(items[index + 1].id)}
          aria-label={isRtl ? 'القسم التالي' : 'Next section'}
        >
          <ChevronDown size={20} aria-hidden="true" />
        </button>
      </div>
      <span
        aria-hidden="true"
        className="block h-[3px] bg-[var(--color-primary)] transition-[width] duration-300"
        style={{ width: `${((index + 1) / items.length) * 100}%` }}
      />
    </nav>,
    document.body,
  );
}
