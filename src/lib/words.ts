// Cuts a short piece of HTML into one span per word, for text that animates.
// Tags are kept; each <em> becomes whatever `em` returns for it, in order.
export function splitWords(
  html: string,
  cls: string,
  em: (n: number) => [open: string, close: string] = () => ['<em>', '</em>'],
) {
  let n = 0;
  let close = '';
  const out = html
    .trim()
    .split(/(<[^>]+>)/)
    .map((token) => {
      if (/^<em\b/.test(token)) {
        const [open, end] = em(n++);
        close = end;
        return open;
      }
      if (token === '</em>') return close;
      if (token.startsWith('<')) return token;
      return token.replace(/\S+/g, (word) => `<span class="${cls}">${word}</span>`);
    })
    .join('');

  /** what is read aloud and copied: the words, whole */
  const plain = html.replace(/<\/p>\s*<p>/g, ' ').replace(/<[^>]+>/g, '').trim();

  return { out, plain };
}
