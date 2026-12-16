import { chromium } from 'playwright';
const b = await chromium.launch(); const dir = process.cwd();
const shot = async (file, out, w, h, dark) => {
  const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 2 });
  await p.goto(`file://${dir}/${file}`); if (dark) await p.evaluate(() => document.documentElement.classList.add('dark'));
  await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
  await p.locator('#s').screenshot({ path: out }); await p.close();
};
await shot('banner.html', 'banner-light.png', 1280, 400, false);
await shot('banner.html', 'banner-dark.png', 1280, 400, true);
await shot('avatar.html', 'avatar.png', 512, 512, false);
const p = await b.newPage({ viewport: { width: 200, height: 60 } });
await p.setContent(`<body style="margin:0;background:#fff;display:flex;gap:12px;padding:10px"><img src="file://${dir}/avatar.png" width=32 height=32 style="border-radius:6px"><img src="file://${dir}/avatar.png" width=20 height=20 style="border-radius:4px"></body>`);
await p.waitForTimeout(300); await p.screenshot({ path: 'avatar-small.png' }); await b.close();
