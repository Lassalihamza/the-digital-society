import { Fragment } from 'react';
import { RotateCcw } from 'lucide-react';
import { useNotebook } from '../../../context/NotebookContext';
import { usePlatform } from '../../../context/PlatformContext';
import type {
  PhenomenonId,
  ThesisWorksheetContent,
} from '../../../types/phenomenon';
import { CopyTextButton } from '../../common/CopyTextButton';

interface ThesisWorksheetProps {
  phenomenonId: PhenomenonId;
  worksheet: ThesisWorksheetContent;
}

/** The student fills five fields; a methodology paragraph assembles itself. */
export function ThesisWorksheet({
  phenomenonId,
  worksheet,
}: ThesisWorksheetProps) {
  const { language } = usePlatform();
  const { worksheets, updateWorksheet, clearWorksheet } = useNotebook();
  const isRtl = language === 'ar';
  const answers = worksheets[phenomenonId] ?? {};
  const filled = worksheet.fields.filter((f) => answers[f.id]?.trim()).length;

  const parts = worksheet.template[language]
    .split(/\{(\w+)\}/)
    .map((text, index) => {
      if (index % 2 === 0) return { text, slot: false, done: true };
      const field = worksheet.fields.find((item) => item.id === text);
      const answer = answers[text]?.trim();
      return {
        text: answer || `[${field?.label[language] ?? text}]`,
        slot: true,
        done: Boolean(answer),
      };
    });

  return (
    <section
      aria-labelledby="applied-station-04-heading"
      className="rounded-[8px] bg-[var(--color-surface)] border border-[var(--color-border)] p-5 sm:p-7 shadow-[var(--shadow-card)] space-y-5"
    >
      <div className="flex items-start gap-3">
        <span
          dir="ltr"
          className="inline-flex items-center justify-center min-w-[32px] h-[28px] px-2 rounded-[4px] bg-[var(--color-surface-muted)] border border-[var(--color-border)] tds-font-mono text-[12px] font-semibold text-[var(--color-primary)] shrink-0 mt-0.5"
        >
          04
        </span>
        <div className="space-y-1">
          <h2
            id="applied-station-04-heading"
            className="tds-font-display tds-type-h2 text-[var(--color-text-primary)]"
          >
            {isRtl ? 'ورقة عمل رسالتك' : 'Your Thesis Worksheet'}
          </h2>
          <p className="text-[14px] text-[var(--color-text-secondary)] max-w-[62ch]">
            {isRtl
              ? 'املأ الحقول بمعطيات دراستك، فتتكوّن مسودة فقرة منهجية يمكنك نسخها ثم تعديلها بأسلوبك. تُحفظ إجاباتك في هذا المتصفح فقط.'
              : 'Fill in your own study’s details and a draft methodology paragraph takes shape, ready to copy and rework in your own words. Answers stay in this browser only.'}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          {worksheet.fields.map((field) => (
            <div key={field.id}>
              <label
                htmlFor={`worksheet-${field.id}`}
                className="block text-[14px] font-medium text-[var(--color-text-primary)]"
              >
                {field.label[language]}
              </label>
              <input
                id={`worksheet-${field.id}`}
                type="text"
                dir="auto"
                autoComplete="off"
                value={answers[field.id] ?? ''}
                placeholder={
                  (isRtl ? 'مثال: ' : 'e.g. ') + field.placeholder[language]
                }
                onChange={(event) =>
                  updateWorksheet(phenomenonId, field.id, event.target.value)
                }
                className="mt-1 w-full min-h-11 rounded-[4px] border border-[var(--viz-inactive-node)] bg-[var(--color-surface)] px-3 text-[16px] text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] placeholder:text-[14px]"
              />
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-4 rounded-[6px] border border-[var(--color-border)] bg-[var(--color-bg-paper)] p-4 sm:p-5">
          <div className="flex items-baseline justify-between gap-3 text-[13px] text-[var(--color-text-secondary)]">
            <span className="font-semibold text-[var(--color-text-primary)]">
              {isRtl ? 'مسودة الفقرة المنهجية' : 'Draft methodology paragraph'}
            </span>
            <span dir="ltr" className="tds-font-mono tds-tabular-nums">
              {filled} / {worksheet.fields.length}
            </span>
          </div>
          <p
            className={`text-[15px] text-[var(--color-text-primary)] ${
              isRtl ? 'leading-[1.95]' : 'leading-[1.75]'
            }`}
          >
            {parts.map((part, index) =>
              part.slot ? (
                <bdi
                  key={index}
                  className={
                    part.done
                      ? 'font-semibold text-[var(--color-primary)]'
                      : 'rounded-[2px] bg-[var(--color-surface-muted)] px-1 text-[var(--color-text-secondary)]'
                  }
                >
                  {part.text}
                </bdi>
              ) : (
                <Fragment key={index}>{part.text}</Fragment>
              ),
            )}
          </p>
          <div className="mt-auto flex flex-wrap items-center gap-2">
            <CopyTextButton
              getText={() => parts.map((part) => part.text).join('')}
              label={isRtl ? 'نسخ الفقرة' : 'Copy paragraph'}
            />
            {filled > 0 && (
              <button
                type="button"
                onClick={() => clearWorksheet(phenomenonId)}
                className="inline-flex min-h-11 items-center gap-1.5 rounded-[4px] px-3 text-[13px] font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-primary)] cursor-pointer"
              >
                <RotateCcw size={14} aria-hidden="true" />
                {isRtl ? 'إفراغ الحقول' : 'Clear fields'}
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
