// Links that leave the site open in a new tab, so the portfolio stays open.
// Pages of the site itself open in the same tab.
document.querySelectorAll('a[href]').forEach((a) => {
  if (!(a instanceof HTMLAnchorElement)) return;
  if (!a.protocol.startsWith('http') || a.host === location.host) return;
  a.target = '_blank';
  a.relList.add('noopener');
});

export {};
