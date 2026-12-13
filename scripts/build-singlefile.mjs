import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');

function inlineKatexCss() {
  const cssPath = path.join(root, 'vendor/katex/katex.min.css');
  let css = fs.readFileSync(cssPath, 'utf8');
  const fontsDir = path.join(root, 'vendor/katex/fonts');

  // Keep only woff2 fonts embedded as base64 data URIs (compact, modern, 100% offline)
  css = css.replace(/src:[^;]+;/g, (match) => {
    const woff2Match = match.match(/url\(fonts\/([^)]+\.woff2)\)/);
    if (!woff2Match) return match;
    const fontFile = path.join(fontsDir, woff2Match[1]);
    if (!fs.existsSync(fontFile)) return match;
    const b64 = fs.readFileSync(fontFile).toString('base64');
    return `src:url(data:font/woff2;base64,${b64}) format("woff2");`;
  });
  return css;
}

const jsOrder = [
  'vendor/katex/katex.min.js',
  'src/data/meta.js',
  'src/data/cours/college-6e-5e.js',
  'src/data/cours/college-4e-3e.js',
  'src/data/cours/lycee-2de.js',
  'src/data/cours/lycee-1re.js',
  'src/data/cours/lycee-tle-spe-1.js',
  'src/data/cours/lycee-tle-spe-2.js',
  'src/data/cours/lycee-tle-exp.js',
  'src/data/exercices/exercices-college.js',
  'src/data/exercices/exercices-lycee.js',
  'src/data/exercices/exercices-terminale.js',
  'src/data/exercices/exercices-expertes.js',
  'src/data/exercices/exercices-6e-5e-plus.js',
  'src/data/exercices/exercices-4e-3e-a-plus.js',
  'src/data/exercices/exercices-3e-b-2de-a-plus.js',
  'src/data/exercices/exercices-2de-b-1re-a-plus.js',
  'src/data/exercices/exercices-1re-tle-plus.js',
  'src/data/exercices/exercices-tle-plus.js',
  'src/data/exercices/exercices-exp-1-5-plus.js',
  'src/data/exercices/exercices-exp-6-9-plus.js',
  'src/data/annales/brevet-1-2.js',
  'src/data/annales/brevet-3-4-5.js',
  'src/data/annales/bac-1-2.js',
  'src/data/annales/bac-3-4.js',
  'src/data/annales/bac-5-6.js',
  'src/data/methodes.js',
  'src/data/jeux/revision-brevet.js',
  'src/data/jeux/revision-bac.js',
  'src/engine/math.js',
  'src/engine/storage.js',
  'src/engine/search.js',
  'src/engine/generator.js',
  'src/engine/labs.js',
  'src/engine/game.js',
  'src/engine/ui.js'
];

const katexCss = inlineKatexCss();
const designCss = fs.readFileSync(path.join(root, 'src/styles/design-system.css'), 'utf8');

const scriptsConcat = jsOrder.map((rel) => {
  const full = path.join(root, rel);
  const src = fs.readFileSync(full, 'utf8').replace(/<\/script>/gi, '<\\/script>');
  return `/* === ${rel} === */\n${src}`;
}).join('\n;\n');

const html = `<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Théorème — Mathématiques d’Excellence (6e → Terminale Maths Expertes)</title>
  <meta name="description" content="Encyclopédie complète de mathématiques par un Professeur Agrégé : cours 6e → Tle Maths Expertes, exercices gradués, générateur infini et annales intégrales du Brevet et du Bac entièrement rédigées et décomposées." />
  <link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='14' fill='%231d4ed8'/%3E%3Ctext x='50%25' y='54%25' dominant-baseline='middle' text-anchor='middle' font-family='Georgia,serif' font-size='40' font-weight='700' fill='%23ffffff'%3E%E2%88%80%3C/text%3E%3C/svg%3E" />
  <style>${katexCss}</style>
  <style>${designCss}</style>
</head>
<body>
  <div id="app-root"></div>
  <script>
${scriptsConcat}
  </script>
</body>
</html>
`;

const outDist = path.join(root, 'dist/theoreme-maths-excellence.html');
fs.mkdirSync(path.dirname(outDist), { recursive: true });
fs.writeFileSync(outDist, html, 'utf8');

const sizeKb = (Buffer.byteLength(html, 'utf8') / 1024).toFixed(1);
console.log(`Built self-contained bundle: ${outDist} (${sizeKb} KB)`);

// Also copy to artifact path if passed via CLI arg
const extraTarget = process.argv[2];
if (extraTarget) {
  fs.mkdirSync(path.dirname(extraTarget), { recursive: true });
  fs.writeFileSync(extraTarget, html, 'utf8');
  console.log(`Copied self-contained bundle to: ${extraTarget}`);
}
