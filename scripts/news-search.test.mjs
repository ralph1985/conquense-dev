import assert from 'node:assert/strict';
import { test } from 'node:test';
import { getSearchRanges, getSearchTerms, matchesSearchTerms } from '../src/scripts/news-search.ts';

function highlighted(text, query) {
  return getSearchRanges(text, getSearchTerms(query)).map(({ start, end }) => text.slice(start, end));
}

test('search and highlight find the same text irrespective of case or accents', () => {
  const text = 'Introducción a la Ingeniería de software';
  const terms = getSearchTerms('INGENIERIA  introduccion');
  assert.equal(matchesSearchTerms(text, terms), true);
  assert.deepEqual(highlighted(text, 'INGENIERIA  introduccion'), ['Introducción', 'Ingeniería']);
  assert.deepEqual(highlighted('engineering', 'ENGINEERING'), ['engineering']);
  assert.equal(matchesSearchTerms(text, getSearchTerms('ingenieria ausente')), false);
});

test('highlights retain decomposed accents and original UTF-16 offsets', () => {
  const original = 'ingenieri\u0301a';
  assert.deepEqual(highlighted('👩‍💻 ' + original + ' — cafe\u0301', 'ingenieria cafe'), [original, 'cafe\u0301']);
});

test('terms are literal and duplicates and overlapping highlights are merged', () => {
  assert.deepEqual(getSearchTerms('CAFE café'), ['cafe']);
  assert.deepEqual(highlighted('Node.js and NodeXjs; C++ and C', 'Node.js C++'), ['Node.js', 'C++']);
  assert.deepEqual(highlighted('abcde', 'bc cd de'), ['bcde']);
});

test('empty or accent-only queries produce no matches', () => {
  for (const query of ['  ', '\u0301']) {
    assert.equal(matchesSearchTerms('Texto', getSearchTerms(query)), false);
    assert.deepEqual(highlighted('Texto', query), []);
  }
});
