import { Fragment } from 'react';

const LTR_TOKEN_REGEX =
  /(\[[A-Z]+\]|\([A-Za-z0-9α-ω][A-Za-z0-9\s/&+\-–<>.,:%=]*\)|[A-Za-zα-ω]\s=\s\.?\d+|[A-Z][\w-]+(?:,\s[A-Z][\w-]+)+\s&\s[A-Z][\w-]+\s\(\d{4}\)|[A-Za-z][A-Za-z0-9\-–/]*(?:\s+(?:&\s+)?[A-Za-z][A-Za-z0-9\-–/]*)*(?:\s*\(\d{4}\))?|(?:[<>≤≥+\-−]\s*)?\d+(?:[.,]\d+)?%?k?)/g;

interface BidiTextProps {
  text: string;
  isRtl: boolean;
}

export function BidiText({ text, isRtl }: BidiTextProps) {
  if (!isRtl) {
    return <>{text}</>;
  }

  const parts: Array<{ value: string; isLtr: boolean }> = [];
  let lastIndex = 0;

  for (const match of text.matchAll(LTR_TOKEN_REGEX)) {
    const idx = match.index ?? 0;
    const token = match[0];
    if (idx > lastIndex) {
      parts.push({ value: text.slice(lastIndex, idx), isLtr: false });
    }
    parts.push({ value: token, isLtr: true });
    lastIndex = idx + token.length;
  }

  if (lastIndex < text.length) {
    parts.push({ value: text.slice(lastIndex), isLtr: false });
  }

  return (
    <>
      {parts.map((part, index) =>
        part.isLtr ? (
          <bdi key={index} dir="ltr" className="inline-block">
            {part.value}
          </bdi>
        ) : (
          <Fragment key={index}>{part.value}</Fragment>
        ),
      )}
    </>
  );
}
