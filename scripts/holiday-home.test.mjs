import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { Script } from 'node:vm';

const holidayAttribute = 'data-holiday-home';
const readPage = (path) => readFileSync(new URL('../dist/' + path, import.meta.url), 'utf8');
const readCalendarScripts = (html) =>
  [...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/g)]
    .map(([, source]) => source)
    .filter((source) => source.includes(holidayAttribute));

function isHoliday(calendar, instant) {
  class FixedDate extends Date {
    constructor() {
      super(instant);
    }
  }

  let visible;
  calendar.runInNewContext({
    Date: FixedDate,
    document: {
      documentElement: {
        toggleAttribute(name, enabled) {
          assert.equal(name, holidayAttribute);
          visible = enabled;
        },
      },
    },
  });
  return visible;
}

for (const [language, home, news, greeting] of [
  ['ES', 'index.html', 'noticias/index.html', 'Felices fiestas desde Cuenca.'],
  ['EN', 'en/index.html', 'en/news/index.html', 'Happy holidays from Cuenca.'],
]) {
  const html = readPage(home);

  test(language + ' home builds with the localized greeting and one calendar', () => {
    const card = html.match(/<section class="holiday-note(?:\s|")[\s\S]*?<\/section>/)?.[0];
    assert.ok(card);
    assert.ok(card.includes(greeting));
    assert.match(card, /<h2 id="holiday-title"[^>]*>[^<]+<\/h2>/);
    assert.match(card, /<p\b[^>]*>[^<]+<\/p>/);
    const asset = 'assets/holiday/casas-colgadas-' + language.toLowerCase() + '.webp';
    assert.match(card, /role="img" aria-label="[^"]+"/);
    const stylesheetPaths = [...html.matchAll(/<link rel="stylesheet" href="\/([^"]+)"/g)];
    const css = stylesheetPaths.map(([, path]) => readPage(path)).join('\n');
    assert.ok(css.includes('/' + asset));
    assert.doesNotMatch(card, /\sstyle=/);
    assert.doesNotMatch(html, /<style\b[^>]*>[^<]*holiday-note/);
    assert.doesNotMatch(card, /<svg\b/);
    const photo = readFileSync(new URL('../dist/' + asset, import.meta.url));
    assert.equal(photo.toString('ascii', 0, 4), 'RIFF');
    assert.equal(photo.toString('ascii', 8, 12), 'WEBP');
    const header = html.match(/<header\b[^>]*>[\s\S]*?<\/header>/)?.[0];
    assert.ok(header);
    assert.doesNotMatch(header, /holiday-/);
    assert.equal(readCalendarScripts(html).length, 1);
  });

  for (const year of [2026, 2027, 2031]) {
    test(language + ' calendar starts on 6 December and includes 7 January (' + year + ')', () => {
      const calendar = new Script(readCalendarScripts(html)[0]);
      // Madrid midnight in December and January is 23:00 UTC on the previous date.
      for (const [instant, visible] of [
        [year + '-12-05T22:59:59Z', false],
        [year + '-12-05T23:00:00Z', true],
        [(year + 1) + '-01-07T22:59:59Z', true],
        [(year + 1) + '-01-07T23:00:00Z', false],
        [year + '-07-01T10:00:00Z', false],
      ]) {
        assert.equal(isHoliday(calendar, instant), visible, instant);
      }
    });
  }

  test(language + ' news builds without the holiday card, star or calendar', () => {
    const html = readPage(news);
    assert.doesNotMatch(html, /class="holiday-(?:note|star)(?:\s|")/);
    assert.equal(readCalendarScripts(html).length, 0);
  });
}
