import { useId, useState } from 'react';

/** A term that unfolds its meaning inside the sentence, so the reader keeps their place. */
export function GlossaryTerm({ term, meaning }: { term: string; meaning: string }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <>
      <button
        type="button"
        className="tds-term inline text-start"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((value) => !value)}
      >
        {term}
      </button>
      {open && (
        <span
          id={id}
          role="note"
          className="tds-pop my-2 block rounded-[6px] bg-[var(--color-primary-soft)] px-4 py-3 text-[0.92em] leading-[1.65] text-[var(--color-text-primary)]"
        >
          {meaning}
        </span>
      )}
    </>
  );
}
