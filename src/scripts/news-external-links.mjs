const site = new URL('https://www.conquense.dev');
const internalHosts = new Set([site.hostname, 'conquense.dev']);

export function openExternalNewsLinks(links) {
  for (const link of links) {
    const href = link.getAttribute('href');
    if (!href || !URL.canParse(href, site)) continue;

    const url = new URL(href, site);
    if (!['http:', 'https:'].includes(url.protocol) || internalHosts.has(url.hostname)) continue;

    link.target = '_blank';
    link.relList.remove('opener');
    link.relList.add('noopener', 'noreferrer');
  }
}
