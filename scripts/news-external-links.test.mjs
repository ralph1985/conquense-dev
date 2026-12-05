import assert from 'node:assert/strict';
import test from 'node:test';
import { openExternalNewsLinks } from '../src/scripts/news-external-links.mjs';

const link = (href, initialRel = []) => {
  const tokens = new Set(initialRel);
  return {
    getAttribute: () => href,
    tokens,
    relList: {
      add: (...values) => values.forEach((value) => tokens.add(value)),
      remove: (value) => tokens.delete(value),
    },
  };
};

test('opens external web links safely and preserves existing rel tokens', () => {
  const craci = link('https://craci.com/guide', ['nofollow', 'opener']);
  const other = link('//example.com/guide');
  openExternalNewsLinks([craci, other]);
  assert.equal(craci.target, '_blank');
  assert.deepEqual([...craci.tokens], ['nofollow', 'noopener', 'noreferrer']);
  assert.equal(other.target, '_blank');
});

test('leaves internal links, fragments and non-web protocols alone', () => {
  const links = ['/noticias/', '#details', '../other/', 'https://conquense.dev/en/', 'https://www.conquense.dev/', 'mailto:hello@example.com', 'tel:+34123456789'].map((href) => link(href));
  openExternalNewsLinks(links);
  assert.ok(links.every((item) => !item.target && item.tokens.size === 0));
});
