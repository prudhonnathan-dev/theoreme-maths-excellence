(function () {
  window.THEOREME = window.THEOREME || {};

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderLatexString(tex, displayMode) {
    if (window.katex && typeof window.katex.renderToString === 'function') {
      try {
        return window.katex.renderToString(tex.trim(), {
          displayMode: !!displayMode,
          throwOnError: false,
          strict: false,
          trust: false
        });
      } catch (e) {
        return '<code class="math-fallback">' + escapeHtml(tex) + '</code>';
      }
    }
    return '<code class="math-fallback">' + escapeHtml(tex) + '</code>';
  }

  function highlightCode(code, lang) {
    var escaped = escapeHtml(code);
    if (lang === 'python') {
      var kws = /\b(def|return|for|while|if|elif|else|in|range|import|from|as|and|or|not|True|False|None|print|break|continue)\b/g;
      return escaped
        .replace(/(#[^\n]*)/g, '<span class="tok-com">$1</span>')
        .replace(/('[^']*'|"[^"]*")/g, '<span class="tok-str">$1</span>')
        .replace(kws, '<span class="tok-kw">$1</span>');
    }
    if (lang === 'scratch') {
      var skws = /(Quand le drapeau vert est cliqué|Répéter jusqu'à|Répéter|Si|alors|sinon|Mettre|Ajouter|Demander|Dire|Avancer de|Tourner|Aller à|Stylos? en position d'écriture|Relever le stylo|Effacer tout|attendre)/gi;
      return escaped.replace(skws, '<span class="tok-kw">$1</span>');
    }
    return escaped;
  }

  /**
   * Renders rich text with LaTeX ($$...$$ and $...$), Markdown bold/italic/code/lists/tables/fenced code.
   */
  function renderRichText(input) {
    if (!input) return '';
    var text = String(input);

    // 1. Protect fenced code blocks
    var codeBlocks = [];
    text = text.replace(/```(\w*)\n([\s\S]*?)```/g, function (_, lang, code) {
      var idx = codeBlocks.length;
      codeBlocks.push({ lang: lang || 'text', code: code.replace(/\n$/, '') });
      return '\u0000CODEBLOCK_' + idx + '\u0000';
    });

    // 2. Protect display math $$...$$
    var mathBlocks = [];
    text = text.replace(/\$\$([\s\S]*?)\$\$/g, function (_, tex) {
      var idx = mathBlocks.length;
      mathBlocks.push({ display: true, tex: tex });
      return '\u0000MATH_' + idx + '\u0000';
    });

    // 3. Protect inline math $...$ (single line or short span)
    text = text.replace(/\$([^\$\n]+?)\$/g, function (_, tex) {
      var idx = mathBlocks.length;
      mathBlocks.push({ display: false, tex: tex });
      return '\u0000MATH_' + idx + '\u0000';
    });

    // 4. Escape raw HTML
    text = escapeHtml(text);

    // 5. Split into blocks separated by double newlines
    var rawBlocks = text.split(/\n{2,}/);
    var htmlParts = rawBlocks.map(function (block) {
      var trimmed = block.trim();
      if (!trimmed) return '';

      // Pure code block placeholder
      if (/^\u0000CODEBLOCK_\d+\u0000$/.test(trimmed)) {
        return trimmed;
      }

      // Markdown table
      var lines = trimmed.split('\n');
      if (lines.length >= 2 && lines[0].includes('|') && /^\s*\|?[\s:-]+\|/.test(lines[1])) {
        var parseRow = function (line) {
          return line.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map(function (c) { return c.trim(); });
        };
        var headers = parseRow(lines[0]);
        var bodyRows = lines.slice(2).map(parseRow);
        var ths = headers.map(function (h) { return '<th>' + formatInline(h) + '</th>'; }).join('');
        var trs = bodyRows.map(function (r) {
          return '<tr>' + r.map(function (c) { return '<td>' + formatInline(c) + '</td>'; }).join('') + '</tr>';
        }).join('');
        return '<div class="prose-table-wrap"><table class="prose-table"><thead><tr>' + ths + '</tr></thead><tbody>' + trs + '</tbody></table></div>';
      }

      // Unordered list
      if (lines.every(function (l) { return /^\s*[-•*]\s+/.test(l) || l.trim() === ''; })) {
        var items = lines.filter(Boolean).map(function (l) {
          return '<li>' + formatInline(l.replace(/^\s*[-•*]\s+/, '')) + '</li>';
        }).join('');
        return '<ul>' + items + '</ul>';
      }

      // Ordered list (preserve original numbering across split blocks)
      if (lines.every(function (l) { return /^\s*\d+[.)]\s+/.test(l) || l.trim() === ''; })) {
        var nonEmpty = lines.filter(Boolean);
        var firstMatch = nonEmpty.length ? nonEmpty[0].match(/^\s*(\d+)[.)]\s+/) : null;
        var startAttr = (firstMatch && Number(firstMatch[1]) !== 1) ? ' start="' + Number(firstMatch[1]) + '"' : '';
        var oitems = nonEmpty.map(function (l) {
          var m = l.match(/^\s*(\d+)[.)]\s+(.*)$/);
          var valAttr = m ? ' value="' + Number(m[1]) + '"' : '';
          var body = m ? m[2] : l.replace(/^\s*\d+[.)]\s+/, '');
          return '<li' + valAttr + '>' + formatInline(body) + '</li>';
        }).join('');
        return '<ol' + startAttr + '>' + oitems + '</ol>';
      }

      // Mixed paragraph with inline list lines
      var out = [];
      var inUl = false;
      var paraBuf = [];
      var flushPara = function () {
        if (paraBuf.length) {
          out.push('<p>' + paraBuf.map(formatInline).join('<br>') + '</p>');
          paraBuf = [];
        }
      };
      lines.forEach(function (line) {
        if (/^\s*[-•]\s+/.test(line)) {
          flushPara();
          if (!inUl) { out.push('<ul>'); inUl = true; }
          out.push('<li>' + formatInline(line.replace(/^\s*[-•]\s+/, '')) + '</li>');
        } else {
          if (inUl) { out.push('</ul>'); inUl = false; }
          paraBuf.push(line);
        }
      });
      flushPara();
      if (inUl) out.push('</ul>');
      return out.join('');
    });

    var finalHtml = htmlParts.join('\n');

    // 6. Restore math blocks
    finalHtml = finalHtml.replace(/\u0000MATH_(\d+)\u0000/g, function (_, idx) {
      var item = mathBlocks[Number(idx)];
      return renderLatexString(item.tex, item.display);
    });

    // 7. Restore code blocks
    finalHtml = finalHtml.replace(/\u0000CODEBLOCK_(\d+)\u0000/g, function (_, idx) {
      var cb = codeBlocks[Number(idx)];
      return '<div class="code-block-wrap"><div class="code-block-head"><span>Code</span><span class="code-lang-badge">' +
        escapeHtml(cb.lang) + '</span></div><pre class="code-pre"><code>' + highlightCode(cb.code, cb.lang) + '</code></pre></div>';
    });

    return finalHtml;
  }

  function formatInline(s) {
    var inlineCodes = [];
    s = s.replace(/`([^`]+)`/g, function (_, code) {
      var idx = inlineCodes.length;
      inlineCodes.push('<code style="font-family:var(--font-mono);font-size:0.88em;background:var(--bg-hover);padding:0.1em 0.35em;border-radius:4px;">' + code + '</code>');
      return '\u0000ICODE_' + idx + '\u0000';
    });
    s = s
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      .replace(/\*([^*\n]+)\*/g, '<em>$1</em>');
    return s.replace(/\u0000ICODE_(\d+)\u0000/g, function (_, idx) {
      return inlineCodes[Number(idx)];
    });
  }

  /**
   * Renders short inline French prose that may optionally contain $...$ LaTeX.
   * Plain text without $ is escaped and rendered as regular prose (never math italic).
   */
  function renderMathInline(text) {
    if (!text) return '';
    var s = String(text);
    if (s.indexOf('$') === -1) {
      return formatInline(escapeHtml(s));
    }
    var mathBlocks = [];
    s = s.replace(/\$\$([\s\S]*?)\$\$/g, function (_, tex) {
      var idx = mathBlocks.length;
      mathBlocks.push({ display: false, tex: tex });
      return '\u0000IMATH_' + idx + '\u0000';
    });
    s = s.replace(/\$([^\$\n]+?)\$/g, function (_, tex) {
      var idx = mathBlocks.length;
      mathBlocks.push({ display: false, tex: tex });
      return '\u0000IMATH_' + idx + '\u0000';
    });
    s = formatInline(escapeHtml(s));
    return s.replace(/\u0000IMATH_(\d+)\u0000/g, function (_, idx) {
      return renderLatexString(mathBlocks[Number(idx)].tex, false);
    });
  }

  /**
   * Renders a variation table cell value (may be wrapped in $...$ or bare LaTeX like '-\\infty').
   */
  function renderCellLatex(text) {
    if (!text) return '';
    var s = String(text).trim();
    if (s.indexOf('$') !== -1) {
      return renderMathInline(s);
    }
    return renderLatexString(s, false);
  }

  /**
   * Renders an authentic French Tableau de signes / Tableau de variations.
   */
  function renderVariationTable(block) {
    var xs = block.x || [];
    var k = xs.length;
    if (k < 2) return '';
    var colCount = 2 * k - 1; // endpoints + intervals + interior marks

    // Header row for x
    var xCells = '<th class="var-head-col">' + renderLatexString('x', false) + '</th>';
    for (var i = 0; i < k; i++) {
      xCells += '<th style="width:68px;">' + renderCellLatex(xs[i]) + '</th>';
      if (i < k - 1) {
        xCells += '<th></th>';
      }
    }

    var rowsHtml = (block.rows || []).map(function (row) {
      var labelHtml = '<td class="var-head-col">' + renderCellLatex(row.label) + '</td>';
      if (row.type === 'sign') {
        var vals = row.values || [];
        // Map values onto columns: first endpoint empty, then alternating interval / interior point, last endpoint empty
        var cells = '<td></td>';
        for (var j = 0; j < vals.length; j++) {
          var v = vals[j];
          if (j % 2 === 0) {
            // interval sign
            cells += '<td style="font-weight:700;font-size:1.05rem;">' + escapeHtml(v) + '</td>';
          } else {
            // interior separator
            if (v === '||') {
              cells += '<td class="var-double-bar" title="Valeur interdite"></td>';
            } else if (v === '0') {
              cells += '<td class="var-sign-zero">0</td>';
            } else {
              cells += '<td>' + escapeHtml(v) + '</td>';
            }
          }
        }
        cells += '<td></td>';
        return '<tr>' + labelHtml + cells + '</tr>';
      }

      if (row.type === 'var') {
        var pts = row.points || [];
        var svgW = Math.max(360, (k - 1) * 160 + 80);
        var svgH = 96;
        var padX = 46;
        var span = (svgW - 2 * padX) / (k - 1);
        var yMap = { top: 20, high: 36, mid: 48, low: 62, bottom: 78 };

        var arrowsSvg = '';
        for (var p = 0; p < pts.length - 1; p++) {
          var p1 = pts[p];
          var p2 = pts[p + 1];
          var x1 = padX + p * span + 26;
          var x2 = padX + (p + 1) * span - 26;
          var y1 = yMap[p1.rightPos || p1.pos || 'mid'];
          var y2 = yMap[p2.leftPos || p2.pos || 'mid'];
          arrowsSvg += '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="#1D4ED8" stroke-width="1.8" marker-end="url(#var-arr)" />';
        }

        // Double bars inside SVG for interior forbidden values
        var barsSvg = '';
        var htmlOverlay = '';
        for (var q = 0; q < pts.length; q++) {
          var pt = pts[q];
          var pctX = ((padX + q * span) / svgW) * 100;
          var posY = yMap[pt.pos || 'mid'];
          var pctY = (posY / svgH) * 100;

          if (pt.doubleBar) {
            var bx = padX + q * span;
            barsSvg += '<line x1="' + (bx - 3) + '" y1="4" x2="' + (bx - 3) + '" y2="' + (svgH - 4) + '" stroke="#0F172A" stroke-width="1.5" />';
            barsSvg += '<line x1="' + (bx + 3) + '" y1="4" x2="' + (bx + 3) + '" y2="' + (svgH - 4) + '" stroke="#0F172A" stroke-width="1.5" />';
            if (pt.leftVal) {
              var ly = (yMap[pt.leftPos || pt.pos || 'bottom'] / svgH) * 100;
              htmlOverlay += '<div style="position:absolute;left:calc(' + pctX.toFixed(2) + '% - 26px);top:' + ly.toFixed(1) + '%;transform:translate(-50%,-50%);font-size:0.84rem;background:rgba(255,255,255,0.9);padding:0 3px;">' + renderCellLatex(pt.leftVal) + '</div>';
            }
            if (pt.rightVal) {
              var ry = (yMap[pt.rightPos || pt.pos || 'top'] / svgH) * 100;
              htmlOverlay += '<div style="position:absolute;left:calc(' + pctX.toFixed(2) + '% + 26px);top:' + ry.toFixed(1) + '%;transform:translate(-50%,-50%);font-size:0.84rem;background:rgba(255,255,255,0.9);padding:0 3px;">' + renderCellLatex(pt.rightVal) + '</div>';
            }
          } else if (pt.val) {
            htmlOverlay += '<div style="position:absolute;left:' + pctX.toFixed(2) + '%;top:' + pctY.toFixed(1) + '%;transform:translate(-50%,-50%);font-size:0.88rem;background:rgba(255,255,255,0.92);padding:1px 4px;border-radius:3px;">' + renderCellLatex(pt.val) + '</div>';
          }
        }

        var svgHtml = '<div style="position:relative;width:100%;height:' + svgH + 'px;">' +
          '<svg viewBox="0 0 ' + svgW + ' ' + svgH + '" preserveAspectRatio="none" style="width:100%;height:100%;display:block;">' +
          '<defs><marker id="var-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
          '<path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#1D4ED8"/></marker></defs>' +
          barsSvg + arrowsSvg + '</svg>' + htmlOverlay + '</div>';

        return '<tr>' + labelHtml + '<td colspan="' + colCount + '" class="var-canvas-cell">' + svgHtml + '</td></tr>';
      }
      return '';
    }).join('');

    return '<div class="variation-wrap">' +
      (block.title ? '<div class="variation-title">' + escapeHtml(block.title) + '</div>' : '') +
      '<table class="variation-table"><thead><tr class="var-x-row">' + xCells + '</tr></thead><tbody>' + rowsHtml + '</tbody></table></div>';
  }

  window.THEOREME.math = {
    escapeHtml: escapeHtml,
    renderLatexString: renderLatexString,
    renderRichText: renderRichText,
    renderMathInline: renderMathInline,
    renderVariationTable: renderVariationTable,
    highlightCode: highlightCode
  };
})();
