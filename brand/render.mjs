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
await b.close();
