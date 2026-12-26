import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const ROOT = process.cwd();
const TARGETS = ['src/i18n/ui.ts', 'src/components', 'src/layouts', 'src/pages'];

const BANNED_PATTERNS = [
  // Personal data protection (never expose personal phone, Gmail, or address)
  { name: 'privacy:phone', regex: /8505/ },
  { name: 'privacy:gmail', regex: /nicolasabarc@gmail/i },
  { name: 'privacy:commune', regex: /ñuñoa/i },

  // Zero day-job corporate stack leakage into Datasapiens studio copy
  { name: 'scope:day-job', regex: /\b(Power BI|TMDL|Databricks|DirectQuery|Unity Catalog)\b/i },

  // English AI clichés
  { name: 'slop:en-cliche', regex: /\b(delve|pivotal|landscape|leverage|seamless|robust|game-changer|testament|tapestry)\b/i },
  { name: 'slop:en-phrase', regex: /(it's important to note|in conclusion|i hope this helps|rarely a lack of)/i },

  // Spanish AI clichés & canned formulas
  { name: 'slop:es-cliche', regex: /(en conclusión|es importante destacar|sin duda|potenciar|revolucionar|en el panorama actual|cabe mencionar|espero que esto te ayude)/i },
  { name: 'slop:es-formula', regex: /(no consiste en |el dilema clásico|el resultado es predecible|una trampa frecuente)/i },
];

function collectFiles(entry) {
  const full = join(ROOT, entry);
  const st = statSync(full);
  if (st.isFile()) return [full];
  const out = [];
  for (const name of readdirSync(full)) {
    out.push(...collectFiles(join(entry, name)));
  }
  return out;
}

const files = TARGETS.flatMap(collectFiles).filter((f) => /\.(md|ts|astro)$/.test(f));
const failures = [];

for (const file of files) {
  const rel = relative(ROOT, file);
  const text = readFileSync(file, 'utf8');

  for (const rule of BANNED_PATTERNS) {
    const match = text.match(rule.regex);
    if (match) {
      failures.push(`${rel}: matched [${rule.name}] -> "${match[0]}"`);
    }
  }
}

if (failures.length > 0) {
  console.error('Content audit FAILED:\n' + failures.map((f) => `  - ${f}`).join('\n'));
  process.exit(1);
}

console.log(`Content audit PASSED (${files.length} files checked, 0 slop/privacy/scope issues).`);
