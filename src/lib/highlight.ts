export type CodeLang = 'powershell' | 'bash' | 'json' | 'toml' | 'text';

function escapeHtml(str: string): string {
  return str
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function wrap(cls: string, raw: string): string {
  return `<span class="${cls}">${escapeHtml(raw)}</span>`;
}

function highlightLineShell(line: string): string {
  const commentIdx = (() => {
    let inSingle = false;
    let inDouble = false;
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (ch === "'" && !inDouble) inSingle = !inSingle;
      else if (ch === '"' && !inSingle) inDouble = !inDouble;
      else if (ch === '#' && !inSingle && !inDouble && (i === 0 || line[i - 1] === ' ')) {
        return i;
      }
    }
    return -1;
  })();

  const codePart = commentIdx >= 0 ? line.slice(0, commentIdx) : line;
  const commentPart = commentIdx >= 0 ? line.slice(commentIdx) : '';

  const tokenRe =
    /("[^"]*"|'[^']*'|\$[A-Za-z_][A-Za-z0-9_:]*|--?[A-Za-z0-9-]+|\b(?:python3?|py|pip|helix|helix-mcp|Set-ExecutionPolicy|source)\b)/g;
  let out = '';
  let last = 0;
  for (const m of codePart.matchAll(tokenRe)) {
    const idx = m.index ?? 0;
    if (idx > last) out += wrap('hl-plain', codePart.slice(last, idx));
    const tok = m[0];
    if (tok.startsWith('"') || tok.startsWith("'")) out += wrap('hl-string', tok);
    else if (tok.startsWith('$') || tok.startsWith('-')) out += wrap('hl-flag', tok);
    else out += wrap('hl-keyword', tok);
    last = idx + tok.length;
  }
  if (last < codePart.length) out += wrap('hl-plain', codePart.slice(last));
  if (commentPart) out += wrap('hl-comment', commentPart);
  return out || ' ';
}

function highlightLineJson(line: string): string {
  const tokenRe = /("[^"]*"\s*:|"[^"]*"|\b(?:true|false|null|\d+)\b)/g;
  let out = '';
  let last = 0;
  for (const m of line.matchAll(tokenRe)) {
    const idx = m.index ?? 0;
    if (idx > last) out += wrap('hl-plain', line.slice(last, idx));
    const tok = m[0];
    if (tok.endsWith(':')) {
      const key = tok.slice(0, -1);
      out += wrap('hl-keyword', key) + wrap('hl-plain', ':');
    } else if (tok.startsWith('"')) {
      out += wrap('hl-string', tok);
    } else {
      out += wrap('hl-number', tok);
    }
    last = idx + tok.length;
  }
  if (last < line.length) out += wrap('hl-plain', line.slice(last));
  return out || ' ';
}

function highlightLineToml(line: string): string {
  const trimmed = line.trim();
  if (trimmed.startsWith('[')) return wrap('hl-keyword', line);
  if (trimmed.startsWith('#')) return wrap('hl-comment', line);
  const eq = line.indexOf('=');
  if (eq > 0) {
    const k = line.slice(0, eq);
    const v = line.slice(eq + 1);
    return wrap('hl-flag', k) + wrap('hl-plain', '=') + highlightLineJson(v);
  }
  return wrap('hl-plain', line);
}

export function highlightCode(code: string, lang: CodeLang = 'text'): string {
  const clean = code.replace(/\r\n/g, '\n').trimEnd();
  if (lang === 'text') return escapeHtml(clean);
  return clean
    .split('\n')
    .map((line) => {
      if (lang === 'json') return highlightLineJson(line);
      if (lang === 'toml') return highlightLineToml(line);
      return highlightLineShell(line);
    })
    .join('\n');
}
