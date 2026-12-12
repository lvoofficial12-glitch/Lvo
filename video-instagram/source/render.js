// Rendu image par image de comp.html puis encodage MP4.
// node render.js out.mp4 [fps] [t1,t2,...  pour des images de contrôle seulement]
const { chromium } = require('playwright');
const { execFileSync } = require('child_process');
const fs = require('fs'), path = require('path');
const D = __dirname;
const out = process.argv[2] || 'reel.mp4';
const FPS = +(process.argv[3] || 30);
const stills = process.argv[4] ? process.argv[4].split(',').map(Number) : null;
const DUR = 18.0;
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  page.on('pageerror', e => console.log('PAGE ERR', e.message));
  await page.goto('file://' + path.join(D, 'comp.html'));
  await page.evaluate(() => window.READY);
  const ok = await page.evaluate(() => window.FONT_OK); if (!ok) { console.log('POLICE SYNE NON CHARGÉE'); process.exit(1); }
  const fdir = path.join(D, 'frames');
  fs.rmSync(fdir, { recursive: true, force: true }); fs.mkdirSync(fdir);
  const times = stills || Array.from({ length: Math.round(DUR * FPS) }, (_, i) => i / FPS);
  for (let i = 0; i < times.length; i++) {
    await page.evaluate(t => window.seek(t), times[i]);
    await page.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))));
    await page.screenshot({ path: path.join(fdir, String(i).padStart(4, '0') + (stills ? `_${times[i]}` : '') + '.png') });
    if (i % 60 === 0) process.stdout.write(`${i}/${times.length}\n`);
  }
  await browser.close();
  if (!stills) {
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', String(FPS), '-i', path.join(fdir, '%04d.png'),
      '-f', 'lavfi', '-t', String(DUR), '-i', 'anullsrc=r=48000:cl=stereo', '-c:v', 'libx264', '-preset', 'slow', '-crf', '15', '-pix_fmt', 'yuv420p', '-profile:v', 'high', '-movflags', '+faststart', '-c:a', 'aac', '-shortest', path.join(D, out)]);
    console.log('OK', out);
  }
})();
