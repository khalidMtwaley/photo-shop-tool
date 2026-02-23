const fs = require('fs');
const path = require('path');
const archiver = require('archiver');

async function pack() {
  const outDir = path.resolve(__dirname, '..', 'release');
  if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });
  const outPath = path.join(outDir, 'shadow8af.zip');
  const output = fs.createWriteStream(outPath);
  const archive = archiver('zip', { zlib: { level: 9 } });

  output.on('close', () => {
    console.log('Pack completed:', outPath, archive.pointer(), 'bytes');
  });

  archive.on('warning', err => { if (err.code === 'ENOENT') console.warn(err); else throw err; });
  archive.on('error', err => { throw err; });

  archive.pipe(output);

  // include manifest
  archive.file(path.resolve(__dirname, '..', 'manifest.json'), { name: 'manifest.json' });
  // include dist
  const distPath = path.resolve(__dirname, '..', 'dist');
  if (fs.existsSync(distPath)) archive.directory(distPath, 'dist');
  // include styles + docs + package.json
  archive.directory(path.resolve(__dirname, '..', 'styles'), 'styles');
  if (fs.existsSync(path.resolve(__dirname, '..', 'docs'))) archive.directory(path.resolve(__dirname, '..', 'docs'), 'docs');
  archive.file(path.resolve(__dirname, '..', 'README.md'), { name: 'README.md' });

  await archive.finalize();
}

pack().catch(err => { console.error(err); process.exit(1); });
