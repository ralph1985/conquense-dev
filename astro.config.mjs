import { satteri } from '@astrojs/markdown-satteri';
import { defineConfig } from 'astro/config';

const site = 'https://www.conquense.dev';
const internalHosts = new Set([new URL(site).hostname, 'conquense.dev']);

export default defineConfig({
  site,
  output: 'static',
  markdown: {
    processor: satteri({
      hastPlugins: [{
        name: 'news-external-links',
        element: {
          filter: ['a'],
          visit(node, ctx) {
            if (!/\/src\/content\/news\/(?:es|en)\/.*\.md$/.test(ctx.fileURL?.pathname ?? '')) return;

            const { href, rel } = node.properties;
            if (typeof href !== 'string' || !URL.canParse(href, site)) return;

            const url = new URL(href, site);
            if (!['http:', 'https:'].includes(url.protocol) || internalHosts.has(url.hostname)) return;

            const tokens = Array.isArray(rel) ? rel : String(rel ?? '').split(/\s+/);
            ctx.setProperty(node, 'target', '_blank');
            ctx.setProperty(node, 'rel', [...new Set([
              ...tokens.filter((token) => token && token.toLowerCase() !== 'opener'),
              'noopener',
              'noreferrer',
            ])]);
          },
        },
      }],
    }),
  },
});
