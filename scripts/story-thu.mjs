// Bấm mọi nút story trên các trang, lưu ảnh 1080×1920 để tự xem trước khi mở PR.
// Cần bản preview đang chạy:  pnpm build && pnpm preview --port 4321
// Dùng:  node scripts/story-thu.mjs <thư-mục-ra> <slug|bia> [slug ...] [--dat id=giá trị ...]
//   vd:  node scripts/story-thu.mjs /tmp/story ba-nam-vang-chao-dao --dat t18a-vay=40
// --dat đặt giá trị cho ô input (thanh kéo) trước khi tạo story, để chụp đúng trạng thái muốn khoe.
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
import { writeFileSync, mkdirSync } from 'node:fs';

const args = process.argv.slice(2), i = args.indexOf('--dat');
const dat = i >= 0 ? args.splice(i).slice(1).map(s => s.split('=')) : [];
const [out, ...slugs] = args;
if (!out || !slugs.length) { console.error('Dùng: node scripts/story-thu.mjs <thư-mục-ra> <slug|bia> [slug ...] [--dat id=giá trị ...]'); process.exit(1); }
mkdirSync(out, { recursive: true });
const goc = process.env.GOC || 'http://localhost:4321/kinh-te-tu-so-0/';
const b = await chromium.launch(), loi = [];
for (const slug of slugs) {
  const p = await (await b.newContext({ viewport: { width: 390, height: 844 } })).newPage();
  p.on('pageerror', e => loi.push(slug + ': ' + e.message));
  p.on('console', m => m.type() === 'error' && loi.push(slug + ': ' + m.text()));
  await p.goto(goc + (slug === 'bia' ? '' : 'trang/' + slug + '/'));
  await p.evaluate(dat => dat.forEach(([id, v]) => { const a = document.getElementById(id); if (a) { a.value = v; a.dispatchEvent(new Event('input')); } }), dat);
  const n = await p.locator('.nut-story').count();
  for (let k = 0; k < n; k++) {
    await p.locator('.nut-story').nth(k).click();
    await p.waitForFunction(() => document.getElementById('story-hop').open && !!document.getElementById('story-anh').getAttribute('src'), null, { timeout: 8000 });
    const b64 = await p.evaluate(async () => { const r = await fetch(document.getElementById('story-anh').src); const bl = await r.blob(); return await new Promise(ok => { const f = new FileReader(); f.onload = () => ok(f.result.split(',')[1]); f.readAsDataURL(bl); }); });
    writeFileSync(`${out}/${slug}-${k}.png`, Buffer.from(b64, 'base64'));
    await p.click('#story-dong');
  }
  console.log(slug + ': ' + n + ' story');
}
console.log(loi.length ? loi.join('\n') : 'Không lỗi console.');
await b.close();
