import { useEffect, useRef, type ReactNode } from 'react';
import { Check, X } from 'lucide-react';
import { usePlatform } from '../../context/PlatformContext';
import {
  LOOKS,
  SCALES,
  THEMES,
  TONES,
  TYPEFACES,
  loadTypeface,
  usePreferences,
  type FigureLook,
  type FigureTone,
  type Theme,
  type Typeface,
} from '../../context/PreferencesContext';
import type { BilingualText } from '../../types/phenomenon';
import { FigureShape, TONE_VAR } from '../common/Figure';

const THEME_NAMES: Record<Theme, BilingualText> = {
  paper: { ar: 'ورق', en: 'Paper' },
  mist: { ar: 'ضباب', en: 'Mist' },
  grove: { ar: 'بستان', en: 'Grove' },
  clay: { ar: 'طين', en: 'Clay' },
  night: { ar: 'ليل', en: 'Night' },
  contrast: { ar: 'تباين عالٍ', en: 'High contrast' },
};

const TYPE_NAMES: Record<Typeface, { name: BilingualText; sample: string }> = {
  editorial: {
    name: { ar: 'تحريري', en: 'Editorial' },
    sample: '"Noto Naskh Arabic", "Source Serif 4", serif',
  },
  book: { name: { ar: 'كتاب', en: 'Book' }, sample: '"Amiri", serif' },
  kufi: {
    name: { ar: 'كوفي', en: 'Poster' },
    sample: '"Reem Kufi", sans-serif',
  },
  clear: {
    name: { ar: 'واضح', en: 'Clear' },
    sample: '"Readex Pro", sans-serif',
  },
};

const LOOK_NAMES: Record<FigureLook, BilingualText> = {
  plain: { ar: 'بسيطة', en: 'Plain' },
  glasses: { ar: 'نظارة', en: 'Glasses' },
  hijab: { ar: 'حجاب', en: 'Headscarf' },
  cap: { ar: 'قبعة', en: 'Cap' },
  curls: { ar: 'شعر مجعّد', en: 'Curls' },
  headphones: { ar: 'سماعات', en: 'Headphones' },
};

const TONE_NAMES: Record<FigureTone, BilingualText> = {
  primary: { ar: 'طيني', en: 'Terracotta' },
  secondary: { ar: 'زيتوني', en: 'Sage' },
  info: { ar: 'أزرق', en: 'Blue' },
  warning: { ar: 'مغرة', en: 'Ochre' },
  plum: { ar: 'برقوقي', en: 'Plum' },
};

const CHOICE =
  'cursor-pointer rounded-[6px] border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)]';
const chosen = (active: boolean) =>
  active
    ? 'border-[var(--color-primary)] shadow-[inset_0_0_0_1px_var(--color-primary)]'
    : 'border-[var(--color-border)] hover:border-[var(--color-text-muted)]';

function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <fieldset className="min-w-0 border-0 p-0">
      <legend className="mb-2 text-[14px] font-semibold text-[var(--color-text-primary)]">
        {title}
      </legend>
      {children}
    </fieldset>
  );
}

function Toggle({
  label,
  note,
  on,
  onChange,
}: {
  label: string;
  note: string;
  on: boolean;
  onChange: (value: boolean) => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      onClick={() => onChange(!on)}
      className="flex min-h-12 w-full cursor-pointer items-center justify-between gap-4 rounded-[6px] py-1.5 text-start"
    >
      <span>
        <span className="block text-[14px] font-medium">{label}</span>
        <span className="block text-[13px] leading-[1.5] text-[var(--color-text-secondary)]">
          {note}
        </span>
      </span>
      <span
        aria-hidden="true"
        className={`flex h-7 w-12 shrink-0 items-center rounded-full border p-[3px] transition-colors ${
          on
            ? 'justify-end border-[var(--color-primary)] bg-[var(--color-primary)]'
            : 'justify-start border-[var(--color-text-muted)] bg-[var(--color-surface-muted)]'
        }`}
      >
        <span
          className={`h-5 w-5 rounded-full ${
            on ? 'bg-[var(--color-text-inverted)]' : 'bg-[var(--color-text-muted)]'
          }`}
        />
      </span>
    </button>
  );
}

/**
 * Changes apply to the page behind the sheet at once, so the reader judges a
 * setting on the text they were reading rather than on a sample.
 */
export function PersonalizeSheet({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { language } = usePlatform();
  const { prefs, setPreference, resetPreferences } = usePreferences();
  const isRtl = language === 'ar';
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      TYPEFACES.forEach(loadTypeface);
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      className="tds-sheet"
      aria-labelledby="personalize-heading"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="px-5 pb-6">
        <div className="sticky top-0 z-10 -mx-5 flex items-center justify-between gap-3 border-b border-[var(--color-divider)] bg-[var(--color-surface)] px-5 py-2.5">
          <h2 id="personalize-heading" className="tds-font-display text-[20px]">
            {isRtl ? 'اجعلها على طريقتك' : 'Make it yours'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={isRtl ? 'إغلاق' : 'Close'}
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-[6px] hover:bg-[var(--color-surface-muted)]"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <div className="space-y-6 pt-4">
          <Group title={isRtl ? 'الأجواء' : 'Atmosphere'}>
            <div className="grid grid-cols-3 gap-2">
              {THEMES.map((theme) => (
                <button
                  key={theme}
                  type="button"
                  data-theme={theme}
                  aria-pressed={prefs.theme === theme}
                  onClick={() => setPreference('theme', theme)}
                  className={`${CHOICE} ${chosen(prefs.theme === theme)} min-h-[68px] bg-[var(--color-bg-paper)] p-2 text-start text-[var(--color-text-primary)]`}
                >
                  <span aria-hidden="true" className="flex gap-1">
                    {['--color-primary', '--color-secondary', '--color-ochre', '--color-info'].map(
                      (token) => (
                        <span
                          key={token}
                          className="h-3.5 w-3.5 rounded-full"
                          style={{ backgroundColor: `var(${token})` }}
                        />
                      ),
                    )}
                  </span>
                  <span className="mt-2 flex items-center gap-1 text-[13px] font-medium">
                    {THEME_NAMES[theme][language]}
                    {prefs.theme === theme && <Check size={14} aria-hidden="true" />}
                  </span>
                </button>
              ))}
            </div>
          </Group>

          <Group title={isRtl ? 'الخط' : 'Typeface'}>
            <div className="grid grid-cols-4 gap-2">
              {TYPEFACES.map((type) => (
                <button
                  key={type}
                  type="button"
                  aria-pressed={prefs.typeface === type}
                  onClick={() => setPreference('typeface', type)}
                  className={`${CHOICE} ${chosen(prefs.typeface === type)} flex min-h-[72px] flex-col items-center justify-center gap-1`}
                >
                  <span
                    aria-hidden="true"
                    className="text-[24px] font-semibold leading-none"
                    style={{ fontFamily: TYPE_NAMES[type].sample }}
                  >
                    {isRtl ? 'ضاد' : 'Aa'}
                  </span>
                  <span className="text-[13px]">{TYPE_NAMES[type].name[language]}</span>
                </button>
              ))}
            </div>
          </Group>

          <Group title={isRtl ? 'حجم القراءة' : 'Reading size'}>
            <div className="grid grid-cols-4 gap-2">
              {SCALES.map((scale, index) => (
                <button
                  key={scale}
                  type="button"
                  aria-pressed={prefs.scale === index}
                  aria-label={`${Math.round(scale * 100)}%`}
                  onClick={() => setPreference('scale', index)}
                  className={`${CHOICE} ${chosen(prefs.scale === index)} min-h-12 font-medium`}
                  style={{ fontSize: 13 + index * 4 }}
                >
                  {isRtl ? 'أ' : 'A'}
                </button>
              ))}
            </div>
          </Group>

          <div className="divide-y divide-[var(--color-divider)] border-y border-[var(--color-divider)]">
            <Toggle
              label={isRtl ? 'سطور أوسع' : 'Looser lines'}
              note={isRtl ? 'مسافة أكبر بين أسطر الفصول.' : 'More space between lines in the chapters.'}
              on={prefs.airy}
              onChange={(value) => setPreference('airy', value)}
            />
            <Toggle
              label={isRtl ? 'ضوء على الفقرة' : 'Paragraph spotlight'}
              note={isRtl ? 'الفقرة التي تقرؤها مضيئة، وما حولها خافت.' : 'The paragraph you are on stays lit; the rest dims.'}
              on={prefs.spotlight}
              onChange={(value) => setPreference('spotlight', value)}
            />
            <Toggle
              label={isRtl ? 'حركة هادئة' : 'Calm motion'}
              note={isRtl ? 'تغيّرات فورية بلا رسوم متحركة.' : 'Changes happen at once, without animation.'}
              on={prefs.calm}
              onChange={(value) => setPreference('calm', value)}
            />
          </div>

          <Group title={isRtl ? 'شخصيتك في الرسوم' : 'Your figure in the diagrams'}>
            <div className="grid grid-cols-6 gap-1.5">
              {LOOKS.map((look) => (
                <button
                  key={look}
                  type="button"
                  aria-pressed={prefs.look === look}
                  aria-label={LOOK_NAMES[look][language]}
                  onClick={() => setPreference('look', look)}
                  className={`${CHOICE} ${chosen(prefs.look === look)} flex h-[72px] items-center justify-center`}
                >
                  <svg viewBox="-18 -40 36 74" style={{ height: 60 }} aria-hidden="true">
                    <FigureShape look={look} fill={TONE_VAR[prefs.tone]} />
                  </svg>
                </button>
              ))}
            </div>
            <div className="mt-2 flex gap-1.5">
              {TONES.map((tone) => (
                <button
                  key={tone}
                  type="button"
                  aria-pressed={prefs.tone === tone}
                  aria-label={TONE_NAMES[tone][language]}
                  onClick={() => setPreference('tone', tone)}
                  className={`${CHOICE} ${chosen(prefs.tone === tone)} flex h-11 flex-1 items-center justify-center`}
                >
                  <span
                    className="h-5 w-5 rounded-full"
                    style={{ backgroundColor: TONE_VAR[tone] }}
                  />
                </button>
              ))}
            </div>
          </Group>

          <div className="flex items-center justify-between gap-4 text-[13px] text-[var(--color-text-secondary)]">
            <span>
              {isRtl ? 'تُحفظ اختياراتك في هذا المتصفح فقط.' : 'Your choices stay in this browser.'}
            </span>
            <button
              type="button"
              onClick={resetPreferences}
              className="min-h-11 shrink-0 cursor-pointer font-medium underline underline-offset-4 hover:text-[var(--color-primary)]"
            >
              {isRtl ? 'الأصلي' : 'Reset'}
            </button>
          </div>
        </div>
      </div>
    </dialog>
  );
}
