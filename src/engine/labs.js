(function () {
  window.THEOREME = window.THEOREME || {};

  // Safe mathematical expression evaluator for the Function Plotter Lab
  function compileExpr(raw) {
    var s = String(raw || 'x^2')
      .replace(/,/g, '.')
      .replace(/\s+/g, '')
      .replace(/\^/g, '**')
      .replace(/(\d)(x)/gi, '$1*$2')
      .replace(/(x)(\()/gi, '$1*$2')
      .replace(/(\))(x)/gi, '$1*$2')
      .replace(/(\))(\()/g, '$1*$2')
      .replace(/\bln\(/gi, 'Math.log(')
      .replace(/\blog\(/gi, 'Math.log10(')
      .replace(/\bexp\(/gi, 'Math.exp(')
      .replace(/\bsqrt\(/gi, 'Math.sqrt(')
      .replace(/\babs\(/gi, 'Math.abs(')
      .replace(/\bsin\(/gi, 'Math.sin(')
      .replace(/\bcos\(/gi, 'Math.cos(')
      .replace(/\btan\(/gi, 'Math.tan(')
      .replace(/\bpi\b/gi, 'Math.PI')
      .replace(/\be\b/g, 'Math.E');

    // Whitelist check: only safe math characters & Math.* identifiers
    var stripped = s.replace(/Math\.(log10|log|exp|sqrt|abs|sin|cos|tan|PI|E)/g, '');
    if (/[^0-9x+\-*/().]/.test(stripped)) {
      return null;
    }
    try {
      var fn = new Function('x', '"use strict"; return (' + s + ');');
      fn(1);
      return fn;
    } catch (e) {
      return null;
    }
  }

  function simpson(fn, a, b, n) {
    if (a === b) return 0;
    var steps = n || 200;
    if (steps % 2 === 1) steps++;
    var h = (b - a) / steps;
    var sum = 0;
    for (var i = 0; i <= steps; i++) {
      var x = a + i * h;
      var y = fn(x);
      if (!Number.isFinite(y)) return NaN;
      var w = (i === 0 || i === steps) ? 1 : (i % 2 === 0 ? 2 : 4);
      sum += w * y;
    }
    return (h / 3) * sum;
  }

  function mountPlotterLab(container) {
    var presets = [
      { label: 'f(x) = (2x+1)e^(-x)', expr: '(2*x+1)*exp(-x)', x0: 0, a: 0, b: 2 },
      { label: 'f(x) = x² - 2x - 1', expr: 'x^2 - 2*x - 1', x0: 1.5, a: 0, b: 2.5 },
      { label: 'f(x) = ln(x)/x', expr: 'ln(x)/x', x0: 1, a: 1, b: 3 },
      { label: 'f(x) = sin(x)(1+cos(x))', expr: 'sin(x)*(1+cos(x))', x0: 1.05, a: 0, b: 3.14 },
      { label: 'f(x) = x³ - 3x', expr: 'x^3 - 3*x', x0: 0.5, a: -1, b: 2 }
    ];

    container.innerHTML =
      '<div class="lab-grid">' +
      '  <div class="lab-controls">' +
      '    <div class="control-group">' +
      '      <label for="lab-expr">Fonction <em>f</em>(<em>x</em>) :</label>' +
      '      <input id="lab-expr" type="text" value="(2*x+1)*exp(-x)" />' +
      '    </div>' +
      '    <div class="preset-chips">' +
      presets.map(function (p, i) {
        return '<button class="preset-chip" data-preset="' + i + '">' + p.label + '</button>';
      }).join('') +
      '    </div>' +
      '    <div class="control-group">' +
      '      <label>Tangente en <em>x</em><sub>0</sub> = <span id="lab-x0-val">0.0</span></label>' +
      '      <input id="lab-x0" type="range" min="-4" max="4" step="0.1" value="0" />' +
      '    </div>' +
      '    <div class="control-group">' +
      '      <label>Borne inférieure <em>a</em> = <span id="lab-a-val">0.0</span></label>' +
      '      <input id="lab-a" type="range" min="-4" max="4" step="0.1" value="0" />' +
      '    </div>' +
      '    <div class="control-group">' +
      '      <label>Borne supérieure <em>b</em> = <span id="lab-b-val">2.0</span></label>' +
      '      <input id="lab-b" type="range" min="-4" max="4" step="0.1" value="2" />' +
      '    </div>' +
      '    <div style="font-size:0.78rem;color:var(--ink-muted);">Syntaxes : <code>x^2</code>, <code>exp(x)</code>, <code>ln(x)</code>, <code>sqrt(x)</code>, <code>sin(x)</code>, <code>cos(x)</code>, <code>abs(x)</code>.</div>' +
      '  </div>' +
      '  <div style="min-width:0;">' +
      '    <div class="lab-canvas-box"><canvas id="lab-plot-canvas" width="640" height="360"></canvas></div>' +
      '    <div class="lab-readout" id="lab-plot-readout"></div>' +
      '  </div>' +
      '</div>';

    var exprEl = container.querySelector('#lab-expr');
    var x0El = container.querySelector('#lab-x0');
    var aEl = container.querySelector('#lab-a');
    var bEl = container.querySelector('#lab-b');
    var canvas = container.querySelector('#lab-plot-canvas');
    var readout = container.querySelector('#lab-plot-readout');

    function draw() {
      var fn = compileExpr(exprEl.value);
      var x0 = parseFloat(x0El.value);
      var a = parseFloat(aEl.value);
      var b = parseFloat(bEl.value);
      container.querySelector('#lab-x0-val').textContent = x0.toFixed(1);
      container.querySelector('#lab-a-val').textContent = a.toFixed(1);
      container.querySelector('#lab-b-val').textContent = b.toFixed(1);

      var ctx = canvas.getContext('2d');
      var W = canvas.width, H = canvas.height;
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, W, H);

      var xMin = -5, xMax = 5, yMin = -4, yMax = 4;
      var toX = function (x) { return ((x - xMin) / (xMax - xMin)) * W; };
      var toY = function (y) { return H - ((y - yMin) / (yMax - yMin)) * H; };

      // Light academic grid
      ctx.strokeStyle = '#f1f5f9';
      ctx.lineWidth = 1;
      for (var gx = Math.ceil(xMin); gx <= xMax; gx++) {
        ctx.beginPath(); ctx.moveTo(toX(gx), 0); ctx.lineTo(toX(gx), H); ctx.stroke();
      }
      for (var gy = Math.ceil(yMin); gy <= yMax; gy++) {
        ctx.beginPath(); ctx.moveTo(0, toY(gy)); ctx.lineTo(W, toY(gy)); ctx.stroke();
      }

      // Axes
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(0, toY(0)); ctx.lineTo(W, toY(0)); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(toX(0), 0); ctx.lineTo(toX(0), H); ctx.stroke();

      // Axis ticks
      ctx.fillStyle = '#64748b';
      ctx.font = '11px Inter, sans-serif';
      for (var tx = -4; tx <= 4; tx++) {
        if (tx !== 0) ctx.fillText(String(tx), toX(tx) - 4, toY(0) + 14);
      }
      for (var ty = -3; ty <= 3; ty++) {
        if (ty !== 0) ctx.fillText(String(ty), toX(0) + 6, toY(ty) + 4);
      }

      if (!fn) {
        readout.innerHTML = '<span style="color:var(--warn-color);">Expression invalide. Exemple : <code>(2*x+1)*exp(-x)</code>.</span>';
        return;
      }

      // Integral shading between a and b
      var lo = Math.min(a, b), hi = Math.max(a, b);
      if (hi - lo > 0.01) {
        ctx.fillStyle = 'rgba(29, 78, 216, 0.12)';
        ctx.beginPath();
        ctx.moveTo(toX(lo), toY(0));
        var started = false;
        for (var px = 0; px <= 200; px++) {
          var sx = lo + (px / 200) * (hi - lo);
          var sy = fn(sx);
          if (Number.isFinite(sy) && Math.abs(sy) < 50) {
            ctx.lineTo(toX(sx), toY(Math.max(yMin - 2, Math.min(yMax + 2, sy))));
            started = true;
          }
        }
        ctx.lineTo(toX(hi), toY(0));
        ctx.closePath();
        if (started) ctx.fill();
      }

      // Curve f(x)
      ctx.strokeStyle = '#1d4ed8';
      ctx.lineWidth = 2.3;
      ctx.beginPath();
      var penDown = false;
      for (var i = 0; i <= W; i++) {
        var cx = xMin + (i / W) * (xMax - xMin);
        var cy = fn(cx);
        if (Number.isFinite(cy) && cy > yMin - 6 && cy < yMax + 6) {
          var py = toY(cy);
          if (!penDown) { ctx.moveTo(i, py); penDown = true; }
          else ctx.lineTo(i, py);
        } else {
          penDown = false;
        }
      }
      ctx.stroke();

      // Tangent at x0
      var h = 1e-4;
      var fx0 = fn(x0);
      var fpx0 = (fn(x0 + h) - fn(x0 - h)) / (2 * h);
      if (Number.isFinite(fx0) && Number.isFinite(fpx0)) {
        ctx.strokeStyle = '#b45309';
        ctx.lineWidth = 1.6;
        ctx.setLineDash([6, 4]);
        ctx.beginPath();
        var tx1 = xMin, ty1 = fpx0 * (tx1 - x0) + fx0;
        var tx2 = xMax, ty2 = fpx0 * (tx2 - x0) + fx0;
        ctx.moveTo(toX(tx1), toY(ty1));
        ctx.lineTo(toX(tx2), toY(ty2));
        ctx.stroke();
        ctx.setLineDash([]);

        // Point M(x0, f(x0))
        ctx.fillStyle = '#b45309';
        ctx.beginPath();
        ctx.arc(toX(x0), toY(fx0), 4.5, 0, Math.PI * 2);
        ctx.fill();
      }

      var integralVal = simpson(fn, a, b, 240);
      var intercept = fx0 - fpx0 * x0;
      var lines = [];
      if (Number.isFinite(fx0) && Number.isFinite(fpx0)) {
        lines.push('**En $x_0 = ' + x0.toFixed(1) + '$** : $f(x_0) \\approx ' + fx0.toFixed(3) + '$, $f\'(x_0) \\approx ' + fpx0.toFixed(3) + '$.');
        lines.push('**Tangente (ambre)** : $y \\approx ' + fpx0.toFixed(3) + 'x ' + (intercept >= 0 ? '+ ' + intercept.toFixed(3) : '- ' + Math.abs(intercept).toFixed(3)) + '$.');
      } else {
        lines.push('$f$ n’est pas définie en $x_0 = ' + x0.toFixed(1) + '$.');
      }
      if (Number.isFinite(integralVal)) {
        lines.push('**Intégrale (zone bleutée)** : $\\displaystyle \\int_{' + a.toFixed(1) + '}^{' + b.toFixed(1) + '} f(x)\\,\\mathrm{d}x \\approx ' + integralVal.toFixed(4) + '$.');
      } else {
        lines.push('Intégrale non calculable sur $[' + a.toFixed(1) + ' ; ' + b.toFixed(1) + ']$ (domaine de définition).');
      }
      readout.innerHTML = window.THEOREME.math.renderRichText(lines.join('\n\n'));
    }

    [exprEl, x0El, aEl, bEl].forEach(function (el) { el.addEventListener('input', draw); });
    container.querySelectorAll('[data-preset]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var p = presets[Number(btn.getAttribute('data-preset'))];
        exprEl.value = p.expr;
        x0El.value = p.x0;
        aEl.value = p.a;
        bEl.value = p.b;
        draw();
      });
    });
    draw();
  }

  function mountTrigoLab(container) {
    var remarkable = [
      { deg: 0, radTex: '0', cosTex: '1', sinTex: '0' },
      { deg: 30, radTex: '\\frac{\\pi}{6}', cosTex: '\\frac{\\sqrt{3}}{2}', sinTex: '\\frac{1}{2}' },
      { deg: 45, radTex: '\\frac{\\pi}{4}', cosTex: '\\frac{\\sqrt{2}}{2}', sinTex: '\\frac{\\sqrt{2}}{2}' },
      { deg: 60, radTex: '\\frac{\\pi}{3}', cosTex: '\\frac{1}{2}', sinTex: '\\frac{\\sqrt{3}}{2}' },
      { deg: 90, radTex: '\\frac{\\pi}{2}', cosTex: '0', sinTex: '1' },
      { deg: 120, radTex: '\\frac{2\\pi}{3}', cosTex: '-\\frac{1}{2}', sinTex: '\\frac{\\sqrt{3}}{2}' },
      { deg: 135, radTex: '\\frac{3\\pi}{4}', cosTex: '-\\frac{\\sqrt{2}}{2}', sinTex: '\\frac{\\sqrt{2}}{2}' },
      { deg: 150, radTex: '\\frac{5\\pi}{6}', cosTex: '-\\frac{\\sqrt{3}}{2}', sinTex: '\\frac{1}{2}' },
      { deg: 180, radTex: '\\pi', cosTex: '-1', sinTex: '0' },
      { deg: 210, radTex: '-\\frac{5\\pi}{6}', cosTex: '-\\frac{\\sqrt{3}}{2}', sinTex: '-\\frac{1}{2}' },
      { deg: 225, radTex: '-\\frac{3\\pi}{4}', cosTex: '-\\frac{\\sqrt{2}}{2}', sinTex: '-\\frac{\\sqrt{2}}{2}' },
      { deg: 240, radTex: '-\\frac{2\\pi}{3}', cosTex: '-\\frac{1}{2}', sinTex: '-\\frac{\\sqrt{3}}{2}' },
      { deg: 270, radTex: '-\\frac{\\pi}{2}', cosTex: '0', sinTex: '-1' },
      { deg: 300, radTex: '-\\frac{\\pi}{3}', cosTex: '\\frac{1}{2}', sinTex: '-\\frac{\\sqrt{3}}{2}' },
      { deg: 315, radTex: '-\\frac{\\pi}{4}', cosTex: '\\frac{\\sqrt{2}}{2}', sinTex: '-\\frac{\\sqrt{2}}{2}' },
      { deg: 330, radTex: '-\\frac{\\pi}{6}', cosTex: '\\frac{\\sqrt{3}}{2}', sinTex: '-\\frac{1}{2}' }
    ];

    container.innerHTML =
      '<div class="lab-grid">' +
      '  <div class="lab-controls">' +
      '    <div class="control-group">' +
      '      <label>Angle <em>θ</em> (degrés) : <span id="trigo-deg-val">60°</span></label>' +
      '      <input id="trigo-deg" type="range" min="0" max="360" step="1" value="60" />' +
      '    </div>' +
      '    <div class="control-group">' +
      '      <label>Exposant de Moivre <em>n</em> (<em>z</em><sup><em>n</em></sup> = e<sup><em>inθ</em></sup>) : <span id="trigo-n-val">2</span></label>' +
      '      <input id="trigo-n" type="range" min="1" max="8" step="1" value="2" />' +
      '    </div>' +
      '    <div style="font-size:0.78rem;font-weight:600;color:var(--ink-secondary);">Angles remarquables :</div>' +
      '    <div class="preset-chips">' +
      remarkable.map(function (r) {
        return '<button class="preset-chip" data-deg="' + r.deg + '">' + window.THEOREME.math.renderLatexString(r.radTex, false) + '</button>';
      }).join('') +
      '    </div>' +
      '  </div>' +
      '  <div style="min-width:0;">' +
      '    <div class="lab-canvas-box" id="trigo-svg-box"></div>' +
      '    <div class="lab-readout" id="trigo-readout"></div>' +
      '  </div>' +
      '</div>';

    var degEl = container.querySelector('#trigo-deg');
    var nEl = container.querySelector('#trigo-n');
    var box = container.querySelector('#trigo-svg-box');
    var readout = container.querySelector('#trigo-readout');

    function draw() {
      var deg = parseInt(degEl.value, 10) % 360;
      var n = parseInt(nEl.value, 10);
      container.querySelector('#trigo-deg-val').textContent = deg + '°';
      container.querySelector('#trigo-n-val').textContent = String(n);

      var rad = (deg * Math.PI) / 180;
      var c = Math.cos(rad), s = Math.sin(rad);
      var cn = Math.cos(n * rad), sn = Math.sin(n * rad);

      var cx = 180, cy = 180, R = 132;
      var mx = cx + R * c, my = cy - R * s;
      var nx = cx + R * cn, ny = cy - R * sn;

      var arcLarge = deg > 180 ? 1 : 0;
      var arcR = 34;
      var ax = cx + arcR * c, ay = cy - arcR * s;

      box.innerHTML =
        '<svg viewBox="0 0 360 360" width="340" height="340" xmlns="http://www.w3.org/2000/svg">' +
        '  <line x1="20" y1="' + cy + '" x2="340" y2="' + cy + '" stroke="#94a3b8" stroke-width="1.2" />' +
        '  <line x1="' + cx + '" y1="20" x2="' + cx + '" y2="340" stroke="#94a3b8" stroke-width="1.2" />' +
        '  <circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="none" stroke="#0f172a" stroke-width="1.6" />' +
        (deg > 0 ? '<path d="M ' + (cx + arcR) + ' ' + cy + ' A ' + arcR + ' ' + arcR + ' 0 ' + arcLarge + ' 0 ' + ax.toFixed(1) + ' ' + ay.toFixed(1) + '" fill="none" stroke="#1d4ed8" stroke-width="2" />' : '') +
        '  <line x1="' + cx + '" y1="' + cy + '" x2="' + mx.toFixed(1) + '" y2="' + my.toFixed(1) + '" stroke="#1d4ed8" stroke-width="2.2" />' +
        '  <line x1="' + mx.toFixed(1) + '" y1="' + my.toFixed(1) + '" x2="' + mx.toFixed(1) + '" y2="' + cy + '" stroke="#047857" stroke-width="1.5" stroke-dasharray="4 3" />' +
        '  <line x1="' + mx.toFixed(1) + '" y1="' + my.toFixed(1) + '" x2="' + cx + '" y2="' + my.toFixed(1) + '" stroke="#b45309" stroke-width="1.5" stroke-dasharray="4 3" />' +
        '  <line x1="' + cx + '" y1="' + cy + '" x2="' + mx.toFixed(1) + '" y2="' + cy + '" stroke="#b45309" stroke-width="3" />' +
        '  <line x1="' + cx + '" y1="' + cy + '" x2="' + cx + '" y2="' + my.toFixed(1) + '" stroke="#047857" stroke-width="3" />' +
        '  <circle cx="' + nx.toFixed(1) + '" cy="' + ny.toFixed(1) + '" r="5" fill="#ffffff" stroke="#b91c1c" stroke-width="2" />' +
        '  <text x="' + (nx + 8).toFixed(1) + '" y="' + (ny - 6).toFixed(1) + '" font-size="12" font-family="Georgia,serif" fill="#b91c1c">z^' + n + '</text>' +
        '  <circle cx="' + mx.toFixed(1) + '" cy="' + my.toFixed(1) + '" r="5.5" fill="#1d4ed8" />' +
        '  <text x="' + (mx + 9).toFixed(1) + '" y="' + (my - 8).toFixed(1) + '" font-size="13" font-weight="bold" font-family="Georgia,serif" fill="#1d4ed8">M(z)</text>' +
        '  <text x="322" y="' + (cy - 6) + '" font-size="12" fill="#475569">cos</text>' +
        '  <text x="' + (cx + 8) + '" y="34" font-size="12" fill="#475569">sin</text>' +
        '</svg>';

      var rem = remarkable.find(function (r) { return r.deg === deg; });
      var lines = [];
      if (rem) {
        lines.push('**Angle remarquable** : $\\theta = ' + rem.radTex + '\\,\\text{rad} = ' + deg + '^\\circ$.');
        lines.push('**Valeurs exactes** : $\\cos\\theta = ' + rem.cosTex + '$, $\\quad \\sin\\theta = ' + rem.sinTex + '$, $\\quad z = \\mathrm{e}^{i' + rem.radTex + '}$.');
      } else {
        lines.push('**Angle** : $\\theta = ' + deg + '^\\circ \\approx ' + rad.toFixed(4) + '\\,\\text{rad}$.');
        lines.push('**Valeurs approchées** : $\\cos\\theta \\approx ' + c.toFixed(4) + '$, $\\quad \\sin\\theta \\approx ' + s.toFixed(4) + '$.');
      }
      lines.push('**Formule de Moivre (point rouge $z^{' + n + '}$)** : $z^{' + n + '} = \\cos(' + (n * deg) + '^\\circ) + i\\sin(' + (n * deg) + '^\\circ) \\approx ' + cn.toFixed(3) + (sn >= 0 ? ' + ' + sn.toFixed(3) + 'i' : ' - ' + Math.abs(sn).toFixed(3) + 'i') + '$.');
      readout.innerHTML = window.THEOREME.math.renderRichText(lines.join('\n\n'));
    }

    degEl.addEventListener('input', draw);
    nEl.addEventListener('input', draw);
    container.querySelectorAll('[data-deg]').forEach(function (b) {
      b.addEventListener('click', function () {
        degEl.value = b.getAttribute('data-deg');
        draw();
      });
    });
    draw();
  }

  function mountBinomialLab(container) {
    container.innerHTML =
      '<div class="lab-grid">' +
      '  <div class="lab-controls">' +
      '    <div class="control-group">' +
      '      <label>Nombre d’épreuves <em>n</em> : <span id="bin-n-val">15</span></label>' +
      '      <input id="bin-n" type="range" min="2" max="40" step="1" value="15" />' +
      '    </div>' +
      '    <div class="control-group">' +
      '      <label>Probabilité de succès <em>p</em> : <span id="bin-p-val">0.40</span></label>' +
      '      <input id="bin-p" type="range" min="0.05" max="0.95" step="0.05" value="0.4" />' +
      '    </div>' +
      '    <div class="control-group">' +
      '      <label>Seuil <em>k</em> : <span id="bin-k-val">6</span></label>' +
      '      <input id="bin-k" type="range" min="0" max="15" step="1" value="6" />' +
      '    </div>' +
      '  </div>' +
      '  <div style="min-width:0;">' +
      '    <div class="lab-canvas-box" id="bin-svg-box"></div>' +
      '    <div class="lab-readout" id="bin-readout"></div>' +
      '  </div>' +
      '</div>';

    var nEl = container.querySelector('#bin-n');
    var pEl = container.querySelector('#bin-p');
    var kEl = container.querySelector('#bin-k');
    var box = container.querySelector('#bin-svg-box');
    var readout = container.querySelector('#bin-readout');

    function logFact(x) {
      var s = 0;
      for (var i = 2; i <= x; i++) s += Math.log(i);
      return s;
    }
    function pmf(n, p, k) {
      return Math.exp(logFact(n) - logFact(k) - logFact(n - k) + k * Math.log(p) + (n - k) * Math.log(1 - p));
    }

    function draw() {
      var n = parseInt(nEl.value, 10);
      var p = parseFloat(pEl.value);
      kEl.max = String(n);
      var k = Math.min(n, parseInt(kEl.value, 10));
      kEl.value = String(k);

      container.querySelector('#bin-n-val').textContent = String(n);
      container.querySelector('#bin-p-val').textContent = p.toFixed(2);
      container.querySelector('#bin-k-val').textContent = String(k);

      var probs = [];
      var maxP = 0;
      var cdf = 0;
      for (var i = 0; i <= n; i++) {
        var pr = pmf(n, p, i);
        probs.push(pr);
        if (pr > maxP) maxP = pr;
        if (i <= k) cdf += pr;
      }

      var W = 580, H = 250, padL = 38, padB = 28, padT = 18;
      var plotW = W - padL - 16, plotH = H - padB - padT;
      var bw = Math.max(4, plotW / (n + 1) - 2);
      var bars = probs.map(function (pr, idx) {
        var x = padL + (idx / (n + 1)) * plotW + 1;
        var bh = (pr / (maxP || 1)) * plotH;
        var y = padT + plotH - bh;
        var fill = idx === k ? '#b45309' : (idx < k ? '#1d4ed8' : '#cbd5e1');
        var tick = (n <= 20 || idx % 5 === 0) ? '<text x="' + (x + bw / 2).toFixed(1) + '" y="' + (H - 8) + '" font-size="10" text-anchor="middle" fill="#64748b">' + idx + '</text>' : '';
        return '<rect x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + bh.toFixed(1) + '" rx="2" fill="' + fill + '" />' + tick;
      }).join('');

      box.innerHTML =
        '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">' +
        '  <line x1="' + padL + '" y1="' + (padT + plotH) + '" x2="' + (W - 12) + '" y2="' + (padT + plotH) + '" stroke="#334155" stroke-width="1.2" />' +
        '  <line x1="' + padL + '" y1="' + padT + '" x2="' + padL + '" y2="' + (padT + plotH) + '" stroke="#334155" stroke-width="1.2" />' +
        '  <text x="4" y="' + (padT + 8) + '" font-size="10" fill="#64748b">' + maxP.toFixed(2) + '</text>' +
        bars +
        '</svg>';

      var E = n * p, V = n * p * (1 - p), sig = Math.sqrt(V);
      var pk = probs[k];
      var ge = 1 - cdf + pk;
      var txt = [
        '**Loi** : $X \\sim \\mathcal{B}(' + n + ' ; ' + p.toFixed(2) + ')$ — **Espérance** $E(X) = ' + E.toFixed(2) + '$, **Écart-type** $\\sigma(X) \\approx ' + sig.toFixed(3) + '$.',
        '**Probabilités** : $P(X = ' + k + ') \\approx ' + pk.toFixed(5) + '$ *(barre ambre)* · $P(X \\le ' + k + ') \\approx ' + cdf.toFixed(5) + '$ *(barres bleues + ambre)* · $P(X \\ge ' + k + ') \\approx ' + ge.toFixed(5) + '$.'
      ].join('\n\n');
      readout.innerHTML = window.THEOREME.math.renderRichText(txt);
    }

    [nEl, pEl, kEl].forEach(function (el) { el.addEventListener('input', draw); });
    draw();
  }

  function mountExpertesLab(container) {
    container.innerHTML =
      '<div class="lab-grid">' +
      '  <div class="lab-controls">' +
      '    <h4 style="margin:0 0 0.25rem;font-family:var(--font-serif);">Arithmétique : Euclide &amp; Bézout</h4>' +
      '    <div style="display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:0.5rem;">' +
      '      <div class="control-group"><label><em>a</em> :</label><input id="exp-a" type="number" value="73" min="1" max="99999" /></div>' +
      '      <div class="control-group"><label><em>b</em> :</label><input id="exp-b" type="number" value="27" min="1" max="99999" /></div>' +
      '    </div>' +
      '    <hr style="border:none;border-top:1px solid var(--border-default);width:100%;margin:0.35rem 0;" />' +
      '    <h4 style="margin:0 0 0.25rem;font-family:var(--font-serif);">Matrice 2 × 2 &amp; Puissance</h4>' +
      '    <div style="display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:0.45rem;">' +
      '      <input id="m-a" type="number" value="3" style="width:100%;min-width:0;padding:0.38rem;border:1px solid var(--border-strong);border-radius:5px;font-family:var(--font-mono);" />' +
      '      <input id="m-b" type="number" value="-1" style="width:100%;min-width:0;padding:0.38rem;border:1px solid var(--border-strong);border-radius:5px;font-family:var(--font-mono);" />' +
      '      <input id="m-c" type="number" value="2" style="width:100%;min-width:0;padding:0.38rem;border:1px solid var(--border-strong);border-radius:5px;font-family:var(--font-mono);" />' +
      '      <input id="m-d" type="number" value="0" style="width:100%;min-width:0;padding:0.38rem;border:1px solid var(--border-strong);border-radius:5px;font-family:var(--font-mono);" />' +
      '    </div>' +
      '    <div class="control-group">' +
      '      <label>Exposant <em>n</em> pour <em>A</em><sup><em>n</em></sup> : <span id="m-n-val">5</span></label>' +
      '      <input id="m-n" type="range" min="1" max="10" step="1" value="5" />' +
      '    </div>' +
      '  </div>' +
      '  <div style="display:flex;flex-direction:column;gap:1rem;min-width:0;">' +
      '    <div class="lab-readout" style="margin-top:0;" id="exp-arith-out"></div>' +
      '    <div class="lab-readout" style="margin-top:0;" id="exp-mat-out"></div>' +
      '  </div>' +
      '</div>';

    var aEl = container.querySelector('#exp-a');
    var bEl = container.querySelector('#exp-b');
    var ma = container.querySelector('#m-a'), mb = container.querySelector('#m-b');
    var mc = container.querySelector('#m-c'), md = container.querySelector('#m-d');
    var mn = container.querySelector('#m-n');
    var arithOut = container.querySelector('#exp-arith-out');
    var matOut = container.querySelector('#exp-mat-out');

    function factorize(n) {
      var res = [], d = 2, x = n;
      while (d * d <= x) {
        var e = 0;
        while (x % d === 0) { e++; x /= d; }
        if (e) res.push(e === 1 ? String(d) : d + '^{' + e + '}');
        d++;
      }
      if (x > 1) res.push(String(x));
      return res.length ? res.join(' \\times ') : '1';
    }

    function updateArith() {
      var a = Math.max(1, Math.min(999999, parseInt(aEl.value, 10) || 1));
      var b = Math.max(1, Math.min(999999, parseInt(bEl.value, 10) || 1));
      var r0 = a, r1 = b, u0 = 1, u1 = 0, v0 = 0, v1 = 1;
      var steps = [];
      while (r1 !== 0) {
        var q = Math.floor(r0 / r1);
        var r2 = r0 - q * r1;
        steps.push('$' + r0 + ' = ' + r1 + ' \\times ' + q + ' + ' + r2 + '$');
        var u2 = u0 - q * u1, v2 = v0 - q * v1;
        r0 = r1; r1 = r2; u0 = u1; u1 = u2; v0 = v1; v1 = v2;
      }
      var d = r0;
      var lcmVal = (a / d) * b;
      var invNote = d === 1
        ? '**Inverse modulaire** : $' + b + '^{-1} \\equiv ' + (((v0 % a) + a) % a) + ' \\pmod{' + a + '}$.'
        : 'Comme $\\mathrm{PGCD}(' + a + ',' + b + ') = ' + d + ' \\neq 1$, $' + b + '$ n’est pas inversible modulo $' + a + '$.';

      var mdText = [
        '**Décompositions** : $' + a + ' = ' + factorize(a) + '$ et $' + b + ' = ' + factorize(b) + '$.',
        '**Algorithme d’Euclide** : ' + steps.join(' $\\to$ '),
        '**Résultats** : $\\mathrm{PGCD}(' + a + ',' + b + ') = ' + d + '$, $\\quad \\mathrm{PPCM}(' + a + ',' + b + ') = ' + lcmVal + '$.',
        '**Identité de Bézout** : $' + a + ' \\times (' + u0 + ') + ' + b + ' \\times (' + v0 + ') = ' + d + '$.',
        invNote
      ].join('\n\n');
      arithOut.innerHTML = window.THEOREME.math.renderRichText(mdText);
    }

    function mul2(X, Y) {
      return [
        [X[0][0] * Y[0][0] + X[0][1] * Y[1][0], X[0][0] * Y[0][1] + X[0][1] * Y[1][1]],
        [X[1][0] * Y[0][0] + X[1][1] * Y[1][0], X[1][0] * Y[0][1] + X[1][1] * Y[1][1]]
      ];
    }

    function updateMat() {
      var a = parseFloat(ma.value) || 0, b = parseFloat(mb.value) || 0;
      var c = parseFloat(mc.value) || 0, d = parseFloat(md.value) || 0;
      var n = parseInt(mn.value, 10);
      container.querySelector('#m-n-val').textContent = String(n);

      var det = a * d - b * c;
      var tr = a + d;
      var A = [[a, b], [c, d]];
      var P = [[1, 0], [0, 1]];
      for (var i = 0; i < n; i++) P = mul2(P, A);

      var invTex = Math.abs(det) < 1e-12
        ? 'Non inversible ($\\det(A) = 0$).'
        : '$A^{-1} = \\frac{1}{' + det + '}\\begin{pmatrix} ' + d + ' & ' + (-b) + ' \\\\ ' + (-c) + ' & ' + a + ' \\end{pmatrix}$';

      var txt = [
        '**Matrice** $A = \\begin{pmatrix} ' + a + ' & ' + b + ' \\\\ ' + c + ' & ' + d + ' \\end{pmatrix}$ — $\\mathrm{Tr}(A) = ' + tr + '$, $\\quad \\det(A) = ' + det + '$.',
        '**Inverse** : ' + invTex,
        '**Puissance** : $A^{' + n + '} = \\begin{pmatrix} ' + P[0][0] + ' & ' + P[0][1] + ' \\\\ ' + P[1][0] + ' & ' + P[1][1] + ' \\end{pmatrix}$'
      ].join('\n\n');
      matOut.innerHTML = window.THEOREME.math.renderRichText(txt);
    }

    [aEl, bEl].forEach(function (el) { el.addEventListener('input', updateArith); });
    [ma, mb, mc, md, mn].forEach(function (el) { el.addEventListener('input', updateMat); });
    updateArith();
    updateMat();
  }

  window.THEOREME.labs = {
    mountPlotterLab: mountPlotterLab,
    mountTrigoLab: mountTrigoLab,
    mountBinomialLab: mountBinomialLab,
    mountExpertesLab: mountExpertesLab
  };
})();
