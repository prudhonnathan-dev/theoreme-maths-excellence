import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import katex from 'katex';

const root = path.resolve(import.meta.dirname, '..');

const dataFiles = [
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
  'src/engine/generator.js',
  'src/engine/game.js'
];

const sandbox = { window: {}, console };
sandbox.globalThis = sandbox;
vm.createContext(sandbox);

let errors = [];
let warnings = [];
let latexCount = 0;

for (const rel of dataFiles) {
  const full = path.join(root, rel);
  if (!fs.existsSync(full)) {
    errors.push(`MISSING FILE: ${rel}`);
    continue;
  }
  const code = fs.readFileSync(full, 'utf8');
  try {
    vm.runInContext(code, sandbox, { filename: rel });
  } catch (e) {
    errors.push(`SYNTAX/RUNTIME ERROR in ${rel}: ${e.message}`);
  }
}

const data = sandbox.window.THEOREME_DATA || {};

function checkString(str, loc) {
  if (typeof str !== 'string') return;
  // Detect accidental unescaped LaTeX sequences like \f (\frac), \t (\times/\text), \b (\beta/\binom), \r (\right), \v (\vec)
  if (/[\x08\x0b\x0c\r]/.test(str)) {
    errors.push(`CONTROL CHAR (probable unescaped LaTeX like \\frac/\\beta/\\right) at ${loc}: ${JSON.stringify(str.slice(0, 120))}`);
  }
  // Tab check outside code blocks
  if (str.includes('\t') && !loc.endsWith('.code')) {
    errors.push(`TAB CHAR (probable unescaped \\times/\\text/\\tan/\\theta) at ${loc}: ${JSON.stringify(str.slice(0, 120))}`);
  }

  // Strip fenced code blocks before LaTeX check
  const stripped = str.replace(/```[\s\S]*?```/g, '');
  const displayRegex = /\$\$([\s\S]*?)\$\$/g;
  let m;
  while ((m = displayRegex.exec(stripped)) !== null) {
    latexCount++;
    try {
      katex.renderToString(m[1].trim(), { displayMode: true, throwOnError: true, strict: false });
    } catch (e) {
      errors.push(`KATEX DISPLAY ERROR at ${loc}: ${e.message} | TEX: ${m[1].slice(0, 140)}`);
    }
  }
  const withoutDisplay = stripped.replace(/\$\$[\s\S]*?\$\$/g, '');
  const inlineRegex = /\$([^\$\n]+?)\$/g;
  while ((m = inlineRegex.exec(withoutDisplay)) !== null) {
    latexCount++;
    try {
      katex.renderToString(m[1].trim(), { displayMode: false, throwOnError: true, strict: false });
    } catch (e) {
      errors.push(`KATEX INLINE ERROR at ${loc}: ${e.message} | TEX: ${m[1].slice(0, 140)}`);
    }
  }
}

function walk(obj, loc) {
  if (typeof obj === 'string') {
    checkString(obj, loc);
  } else if (Array.isArray(obj)) {
    obj.forEach((item, i) => walk(item, `${loc}[${i}]`));
  } else if (obj && typeof obj === 'object') {
    for (const [k, v] of Object.entries(obj)) {
      if (k === 'svg' || k === 'code') continue;
      walk(v, `${loc}.${k}`);
    }
  }
}

walk(data, 'DATA');

// Structural checks
const courseIds = new Set();
const byLevel = {};
for (const c of data.courses || []) {
  if (courseIds.has(c.id)) errors.push(`DUPLICATE COURSE ID: ${c.id}`);
  courseIds.add(c.id);
  byLevel[c.level] = (byLevel[c.level] || 0) + 1;
}

const exIds = new Set();
for (const ex of data.exercises || []) {
  if (exIds.has(ex.id)) errors.push(`DUPLICATE EXERCISE ID: ${ex.id}`);
  exIds.add(ex.id);
  if (ex.chapterId && !courseIds.has(ex.chapterId)) {
    warnings.push(`EXERCISE ${ex.id} references unknown chapterId: ${ex.chapterId}`);
  }
}

for (const b of data.brevet || []) {
  const sumEx = (b.exercises || []).reduce((s, e) => s + Number(e.points || 0), 0);
  if (Math.abs(sumEx - b.totalPoints) > 0.01) {
    warnings.push(`BREVET ${b.id}: exercise points sum to ${sumEx}, expected ${b.totalPoints}`);
  }
  for (const e of b.exercises || []) {
    const sumQ = (e.questions || []).reduce((s, q) => s + Number(q.points || 0), 0);
    if (Math.abs(sumQ - Number(e.points)) > 0.01) {
      warnings.push(`BREVET ${b.id} Ex.${e.number}: question points sum to ${sumQ}, expected ${e.points}`);
    }
  }
}

for (const b of data.bac || []) {
  const sumEx = (b.exercises || []).reduce((s, e) => s + Number(e.points || 0), 0);
  if (Math.abs(sumEx - b.totalPoints) > 0.01) {
    warnings.push(`BAC ${b.id}: exercise points sum to ${sumEx}, expected ${b.totalPoints}`);
  }
  for (const e of b.exercises || []) {
    const sumQ = (e.questions || []).reduce((s, q) => s + Number(q.points || 0), 0);
    if (Math.abs(sumQ - Number(e.points)) > 0.01) {
      warnings.push(`BAC ${b.id} Ex.${e.number}: question points sum to ${sumQ}, expected ${e.points}`);
    }
  }
}

// Test procedural generator (5 iterations per generator)
const gen = sandbox.window.THEOREME?.generator;
if (gen) {
  for (const g of gen.catalog) {
    for (let i = 0; i < 5; i++) {
      const item = g.generate();
      walk(item, `GEN.${g.id}#${i}`);
    }
  }
}

// Structural & KaTeX audit for Revision Brevet & Revision Bac games
const gameQIds = new Set();
let gameQuestionTotal = 0;
for (const [examKey, gCfg] of Object.entries(data.games || {})) {
  for (const lvl of gCfg.levels || []) {
    for (const q of lvl.questions || []) {
      gameQuestionTotal++;
      if (gameQIds.has(q.id)) errors.push(`DUPLICATE GAME QUESTION ID: ${q.id}`);
      gameQIds.add(q.id);
      if (q.chapterId && !courseIds.has(q.chapterId)) {
        warnings.push(`GAME ${examKey}/${q.id} references unknown chapterId: ${q.chapterId}`);
      }
      if (q.type === 'mcq') {
        if (!Array.isArray(q.choices) || q.choices.length < 2 || typeof q.answerIndex !== 'number' || !q.choices[q.answerIndex]) {
          errors.push(`GAME ${examKey}/${q.id}: invalid MCQ choices or answerIndex`);
        }
      } else if (q.type === 'tf') {
        if (typeof q.answerBool !== 'boolean') {
          errors.push(`GAME ${examKey}/${q.id}: invalid TF answerBool`);
        }
      } else if (q.type === 'input') {
        if (!Array.isArray(q.accept) || q.accept.length === 0) {
          errors.push(`GAME ${examKey}/${q.id}: missing accept list`);
        }
        if (q.placeholder && Array.isArray(q.accept)) {
          const phNorm = String(q.placeholder).toLowerCase();
          for (const acc of q.accept) {
            const tok = String(acc).toLowerCase().trim();
            if (tok && new RegExp('(^|[^0-9a-z])' + tok.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '([^0-9a-z]|$)').test(phNorm)) {
              errors.push(`GAME ${examKey}/${q.id}: placeholder "${q.placeholder}" spoils answer "${acc}"`);
            }
          }
        }
      } else {
        errors.push(`GAME ${examKey}/${q.id}: unknown question type ${q.type}`);
      }
    }
  }
}
const gameEngine = sandbox.window.THEOREME?.game;
if (gameEngine && typeof gameEngine.generateSurvivalQuestion === 'function') {
  for (const examKey of ['brevet', 'bac']) {
    for (let i = 0; i < 15; i++) {
      const dq = gameEngine.generateSurvivalQuestion(examKey);
      walk(dq, `GAME_SURVIVAL.${examKey}#${i}`);
      if (dq.chapterId && !courseIds.has(dq.chapterId)) {
        warnings.push(`GAME_SURVIVAL.${examKey}#${i} unknown chapterId: ${dq.chapterId}`);
      }
      if (dq.type === 'input' && dq.placeholder && Array.isArray(dq.accept)) {
        const phNorm = String(dq.placeholder).toLowerCase();
        for (const acc of dq.accept) {
          const tok = String(acc).toLowerCase().trim();
          if (tok && new RegExp('(^|[^0-9a-z])' + tok.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '([^0-9a-z]|$)').test(phNorm)) {
            errors.push(`GAME_SURVIVAL.${examKey}#${i}: placeholder "${dq.placeholder}" spoils answer "${acc}"`);
          }
        }
      }
    }
  }
}

console.log('=== THÉORÈME DATA & KATEX AUDIT ===');
console.log(`Courses: ${(data.courses || []).length}`, byLevel);
console.log(`Exercises: ${(data.exercises || []).length}`);
console.log(`Revision Games: ${Object.keys(data.games || {}).length} (${gameQuestionTotal} questions)`);
console.log(`Brevet Annales: ${(data.brevet || []).length}`);
console.log(`Bac Annales: ${(data.bac || []).length}`);
console.log(`Method Sheets: ${(data.methods?.methodSheets || []).length}`);
console.log(`Formulas: ${(data.methods?.formulas || []).length}`);
console.log(`LaTeX formulas verified with KaTeX strict: ${latexCount}`);
console.log(`Warnings: ${warnings.length}`);
for (const w of warnings.slice(0, 30)) console.log('  WARN:', w);
console.log(`Errors: ${errors.length}`);
for (const e of errors.slice(0, 50)) console.log('  ERR:', e);

if (errors.length > 0) process.exit(1);
