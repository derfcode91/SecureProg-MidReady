// Simple Markdown → HTML renderer for the README viewer

function inlineFormat(text) {
  return text
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\*([^*]+)\*/g,     '<em>$1</em>')
    .replace(/`([^`]+)`/g,       '<code>$1</code>')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
}

export function renderMarkdown(md) {
  const lines = md.split('\n');
  let html = '';
  let inCodeBlock = false;
  let inTable     = false;
  let inUl        = false;
  let codeLines   = [];
  let codeLang    = '';

  const closeUl  = () => { if (inUl)    { html += '</ul>';              inUl    = false; } };
  const closeTbl = () => { if (inTable) { html += '</tbody></table></div>'; inTable = false; } };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    // ── Code fences ──────────────────────────────────────────────────────────
    if (line.startsWith('```')) {
      if (inCodeBlock) {
        const escaped = codeLines.join('\n')
          .replace(/&/g, '&amp;')
          .replace(/</g, '&lt;')
          .replace(/>/g, '&gt;');
        html += `<pre><code class="lang-${codeLang}">${escaped}</code></pre>`;
        codeLines = []; codeLang = ''; inCodeBlock = false;
      } else {
        closeUl(); closeTbl();
        codeLang = line.slice(3).trim();
        inCodeBlock = true;
      }
      continue;
    }

    if (inCodeBlock) { codeLines.push(line); continue; }

    // ── Tables ────────────────────────────────────────────────────────────────
    if (line.startsWith('|')) {
      if (!inTable) {
        closeUl();
        html += '<div class="tbl-wrap"><table>';
        const cells = line.split('|').filter((_, idx, arr) => idx > 0 && idx < arr.length - 1);
        html += '<thead><tr>' + cells.map(c => `<th>${inlineFormat(c.trim())}</th>`).join('') + '</tr></thead><tbody>';
        inTable = true;
        i++; // skip separator row (---|---|---)
        continue;
      } else {
        const cells = line.split('|').filter((_, idx, arr) => idx > 0 && idx < arr.length - 1);
        html += '<tr>' + cells.map(c => `<td>${inlineFormat(c.trim())}</td>`).join('') + '</tr>';
        continue;
      }
    } else {
      closeTbl();
    }

    // ── Headings ──────────────────────────────────────────────────────────────
    if      (line.startsWith('#### ')) { closeUl(); html += `<h4>${inlineFormat(line.slice(5))}</h4>`; }
    else if (line.startsWith('### '))  { closeUl(); html += `<h3>${inlineFormat(line.slice(4))}</h3>`; }
    else if (line.startsWith('## '))   { closeUl(); html += `<h2>${inlineFormat(line.slice(3))}</h2>`; }
    else if (line.startsWith('# '))    { closeUl(); html += `<h1>${inlineFormat(line.slice(2))}</h1>`; }

    // ── Blockquote ────────────────────────────────────────────────────────────
    else if (line.startsWith('> ')) {
      closeUl();
      html += `<blockquote>${inlineFormat(line.slice(2))}</blockquote>`;
    }

    // ── HR ────────────────────────────────────────────────────────────────────
    else if (line.startsWith('---') && line.trim().match(/^-{3,}$/)) {
      closeUl();
      html += '<hr/>';
    }

    // ── Unordered list ────────────────────────────────────────────────────────
    else if (line.match(/^[-*] /)) {
      if (!inUl) { html += '<ul>'; inUl = true; }
      html += `<li>${inlineFormat(line.slice(2))}</li>`;
    }

    // ── Blank line ────────────────────────────────────────────────────────────
    else if (line.trim() === '') {
      closeUl();
      html += '<div class="sp"></div>';
    }

    // ── Paragraph ────────────────────────────────────────────────────────────
    else if (line.trim()) {
      closeUl();
      html += `<p>${inlineFormat(line)}</p>`;
    }
  }

  closeUl();
  closeTbl();
  return html;
}
