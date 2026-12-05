/**
 * Shared invariants for an editorial pair, after validating each article's fields.
 * @param {ReadonlyArray<{ lang: string, sourceUrl: string }>} articles
 * @returns {'languages' | 'source' | null}
 */
export function getTranslationPairError(articles) {
  if (
    articles.length !== 2 ||
    !articles.some((article) => article.lang === 'es') ||
    !articles.some((article) => article.lang === 'en')
  ) return 'languages';

  return articles[0].sourceUrl === articles[1].sourceUrl ? null : 'source';
}
