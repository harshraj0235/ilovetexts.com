/**
 * postinstall script: copy pdfjs worker to public/ so it's self-hosted.
 *
 * Run automatically after `npm install` via the "postinstall" script
 * in package.json. This guarantees the worker version always matches
 * the installed pdfjs-dist version — no CDN, no version mismatch.
 */
const fs = require('fs');
const path = require('path');

const src = require.resolve('pdfjs-dist/build/pdf.worker.min.mjs');
const dest = path.resolve(__dirname, '..', 'public', 'pdf.worker.min.mjs');

if (fs.existsSync(src)) {
  fs.copyFileSync(src, dest);
  console.log('✅ Copied pdf.worker.min.mjs to public/');
} else {
  throw new Error(`pdfjs-dist worker not found at ${src}`);
}

// ── FFmpeg.wasm wrapper ────────────────────────────────────────────────────
// Turbopack (Next 16.4+) cannot bundle @ffmpeg/ffmpeg because it builds its
// worker URL from a variable. Serving the package's ESM files from our own
// origin and importing them at runtime keeps the worker same-origin (allowed
// by the CSP `worker-src 'self'`) and the version locked to package.json.
// The package's "exports" map hides package.json, so locate it on disk.
const ffmpegEsm = path.resolve(__dirname, '..', 'node_modules', '@ffmpeg', 'ffmpeg', 'dist', 'esm');
const ffmpegDest = path.resolve(__dirname, '..', 'public', 'ffmpeg');
fs.mkdirSync(ffmpegDest, { recursive: true });
for (const file of fs.readdirSync(ffmpegEsm)) {
  if (file.endsWith('.js')) fs.copyFileSync(path.join(ffmpegEsm, file), path.join(ffmpegDest, file));
}
console.log('✅ Copied @ffmpeg/ffmpeg ESM build to public/ffmpeg/');
