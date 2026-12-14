// Tidebanner Tactics — make.fun entry packager.
//
// Kang Mus asked for this file to be rewritten plainly by hand, so here it
// is: small, readable, and doing exactly three things when Node runs it.
//
//   1. Copy the game/ and screenshots/ folders that live next to this
//      file into the output folder (MAKEFUN_OUTPUT_DIR, else /output).
//   2. Ask the vendored make.fun helper to build the dossier for that
//      output folder, using the caps from the bounty gate.
//   3. Save the result as dossier.json inside the output folder.
//
// If the dossier step refuses anything, we say why and exit with code 1
// so the failure is impossible to miss.

import { cpSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

// Where this file sits on disk; game/ and screenshots/ are its neighbours.
const entryDir = dirname(fileURLToPath(import.meta.url));

// The scorer tells us where to put things; /output is the fallback.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

// Caps from the bounty gate, written out in full so there is no guessing:
// dossier text up to 160 KiB, at most 4 screenshots of 256 KiB each, and
// the game tree itself bounded in file count, total size and path length.
const caps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function copyFolder(name: string): void {
  const from = join(entryDir, name);
  const to = join(outputDir, name);
  cpSync(from, to, { recursive: true });
  console.log(`copied ${name}/ -> ${to}`);
}

function main(): void {
  mkdirSync(outputDir, { recursive: true });

  copyFolder('game');
  copyFolder('screenshots');

  const dossier = buildDossier(outputDir, caps);
  const dossierPath = join(outputDir, 'dossier.json');
  writeFileSync(dossierPath, dossier);
  console.log(`wrote ${dossierPath} (${dossier.length} bytes)`);
  console.log('Tidebanner Tactics entry packaged OK.');
}

try {
  main();
} catch (err) {
  const reason = err instanceof Error ? err.message : String(err);
  console.error(`packaging failed: ${reason}`);
  process.exit(1);
}
