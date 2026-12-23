// Neon Kart GP — make.fun entry packager.
// Copies game/ and screenshots/ into the output directory and writes
// dossier.json with the vendored make.fun library.
import { cpSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError } from './vendor/makefun-game.ts';

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

try {
  mkdirSync(outDir, { recursive: true });
  cpSync(join(here, 'game'), join(outDir, 'game'), { recursive: true });
  cpSync(join(here, 'screenshots'), join(outDir, 'screenshots'), { recursive: true });
  const dossier = buildDossier(outDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    game_max_files: 993,
    game_max_bytes: 50331648,
    game_path_max_bytes: 1000,
  });
  writeFileSync(join(outDir, 'dossier.json'), dossier);
  console.log('Neon Kart GP packaged to ' + outDir + ' (dossier.json ' + dossier.length + ' bytes)');
} catch (err) {
  if (err instanceof DossierError) {
    console.error('Dossier refused' + (err.limit ? ' [' + err.limit + ']' : '') + ': ' + err.message);
  } else {
    console.error('Packaging failed: ' + (err && err.message ? err.message : err));
  }
  process.exit(1);
}
