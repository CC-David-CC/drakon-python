// A continued string owns its leading spaces. Other lines inherit the diagram suite.
function sourceLines(text, indent) {
  let quote = null;
  return text
    .replace(/\r\n?/g, '\n')
    .split('\n')
    .map((line) => {
      const prefix = quote ? '' : indent;
      let escapedEnd = false;
      for (let i = 0; i < line.length; i++) {
        const ch = line[i];
        if (ch === '\\') {
          if (i + 1 === line.length) escapedEnd = true;
          i++;
          continue;
        }
        if (quote) {
          if (line.startsWith(quote, i)) {
            i += quote.length - 1;
            quote = null;
          }
        } else {
          if (ch === '#') break;
          if (ch === "'" || ch === '"') {
            quote = line.startsWith(ch.repeat(3), i) ? ch.repeat(3) : ch;
            i += quote.length - 1;
          }
        }
      }
      if (quote?.length === 1 && !escapedEnd) quote = null;
      return prefix + line;
    });
}
export const language = {
  id: 'python',
  label: 'Python',
  extension: '.py',
  projectExtension: '.drakonpy',
  accent: '#147d69',
  light: '#d6eee6',
  short: 'PY',
  reserved: new Set(
    'False None True __debug__ and as assert async await break class continue def del elif else except finally for from global if import in is lambda nonlocal not or pass raise return try while with yield'.split(
      ' ',
    ),
  ),
  indent: '    ',
  preamble: [],
  footer: () => [],
  signature: (n, p) => 'def ' + n + '(' + p.join(', ') + '):',
  bind: () => [],
  functionEnd: '',
  comment: '#',
  sourceLines,
  empty: 'pass',
  breakLine: 'break',
  ifOpen: (c) => 'if ' + c + ':',
  elseOpen: 'else:',
  ifClose: '',
  loopOpen(text) {
    const t = (text || '').trim().replace(/:$/, '');
    if (!t) return 'while True:';
    if (/^(for|while)\s+\S/.test(t)) return t + ':';
    if (/^[A-Za-z_]\w*\s+in\s+\S/.test(t)) return 'for ' + t + ':';
    throw Error('Use “for x in items” or “while condition” for this Python loop.');
  },
  loopClose: '',
  assign: (v, e) => v + ' = ' + e,
  storeChoice: (v, e) => v + ' = (' + e + ')',
  readChoice: (v) => v,
  equal: (a, b) => '(' + a + ') == (' + b + ')',
  negate: (c) => 'not (' + c + ')',
  unmatched: 'raise ValueError("Unexpected case value")',
  sample: { condition: 'level >= 70', high: 'return "strong"', low: 'return "weak"' },
  hints: {
    action: 'Example: total += value',
    question: 'Example: level >= 70',
    loopbegin: 'for item in items',
    insertion: 'process(value)',
    select: 'value',
    case: 'Expected value, or empty for default',
    comment: 'Comment',
    shelf: 'Expression',
  },
};
