export interface NewsSearchItem {
  id: string;
  title: string;
  description: string;
  sourceName: string;
  tags: string[];
  content: string;
  publishedAt: string;
  readingTime: number;
  url: string;
}

interface SearchRange {
  start: number;
  end: number;
}

const normalize = (text: string) => text
  .toLowerCase()
  .normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '')
  .replaceAll('ς', 'σ');

export function getSearchTerms(query: string): string[] {
  return [...new Set(normalize(query).split(/\s+/).filter(Boolean))];
}

export function matchesSearchTerms(text: string, terms: readonly string[]): boolean {
  if (!terms.length) return false;
  const normalized = normalize(text);
  return terms.every((term) => normalized.includes(term));
}

export function getSearchRanges(text: string, terms: readonly string[]): SearchRange[] {
  if (!terms.length) return [];

  // Group trailing combining marks with their base so highlights keep the original spelling.
  let normalized = '';
  const offsets: SearchRange[] = [];
  for (const match of text.matchAll(/\P{M}\p{M}*|\p{M}+/gu)) {
    const original = match[0];
    const start = match.index ?? 0;
    const clean = normalize(original);
    normalized += clean;
    for (let unit = 0; unit < clean.length; unit += 1) {
      offsets.push({ start, end: start + original.length });
    }
  }

  const ranges: SearchRange[] = [];
  for (const term of terms) {
    if (!term) continue;
    for (let start = normalized.indexOf(term); start !== -1; start = normalized.indexOf(term, start + 1)) {
      ranges.push({ start: offsets[start].start, end: offsets[start + term.length - 1].end });
    }
  }

  return ranges.sort((a, b) => a.start - b.start || a.end - b.end)
    .reduce<SearchRange[]>((merged, range) => {
      const previous = merged.at(-1);
      if (previous && range.start <= previous.end) previous.end = Math.max(previous.end, range.end);
      else merged.push(range);
      return merged;
    }, []);
}

export function createSearchHighlight(text: string, terms: readonly string[], className = '') {
  const ranges = getSearchRanges(text, terms);
  const fragment = document.createDocumentFragment();
  let end = 0;
  for (const range of ranges) {
    fragment.append(document.createTextNode(text.slice(end, range.start)));
    const mark = document.createElement('mark');
    if (className) mark.className = className;
    mark.textContent = text.slice(range.start, range.end);
    fragment.append(mark);
    end = range.end;
  }
  fragment.append(document.createTextNode(text.slice(end)));
  return { fragment, count: ranges.length };
}
