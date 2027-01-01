import type { AcademicReference } from '../types/phenomenon';

/** "Yan, X., & Wu, X.-Z." -> ["Yan, X.", "Wu, X.-Z."]; "et al." is dropped. */
export function splitAuthors(authors: string): string[] {
  return [
    ...authors
      .replace(/&\s*/g, '')
      .matchAll(/([^,]+,\s(?:\p{Lu}\.[\s-]*)+)(?:,|$)/gu),
  ].map((match) => match[1].trim());
}

/** RIS, readable by Zotero, Mendeley and EndNote. */
export function toRis(reference: AcademicReference): string {
  const { journalOrPublisher: source, doiOrUrl } = reference;
  const journal = source.match(
    /^(.+), (\d+)(?:\((\d+)\))?, (\w+)(?:–(\w+))?$/u,
  );
  const chapter = source.match(/^In .+\(Eds\.\), (.+) \(pp\. (\d+)–(\d+)\)\. (.+)$/u);
  const lines: [string, string][] = [
    [
      'TY',
      journal ? 'JOUR' : chapter ? 'CHAP' : source.includes('Research Center') ? 'RPRT' : 'BOOK',
    ],
    ...splitAuthors(reference.authors).map((a): [string, string] => ['AU', a]),
    ['PY', String(reference.year)],
    ['TI', reference.title],
  ];
  if (journal) {
    const [, name, volume, issue, start, end] = journal;
    lines.push(['JO', name], ['VL', volume]);
    if (issue) lines.push(['IS', issue]);
    lines.push(['SP', start]);
    if (end) lines.push(['EP', end]);
  } else if (chapter) {
    lines.push(
      ['T2', chapter[1]],
      ['SP', chapter[2]],
      ['EP', chapter[3]],
      ['PB', chapter[4]],
    );
  } else {
    lines.push(['PB', source]);
  }
  if (doiOrUrl) {
    const doi = doiOrUrl.match(/doi\.org\/(.+)$/);
    lines.push(doi ? ['DO', doi[1]] : ['UR', doiOrUrl]);
  }
  if (reference.verify) lines.push(['N1', `[VERIFY] ${reference.verify.en}`]);
  lines.push(['ER', '']);
  return lines.map(([tag, value]) => `${tag}  - ${value}`).join('\r\n');
}

export function downloadRis(references: readonly AcademicReference[]): void {
  const blob = new Blob([references.map(toRis).join('\r\n\r\n')], {
    type: 'application/x-research-info-systems;charset=utf-8',
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'the-digital-society-references.ris';
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
