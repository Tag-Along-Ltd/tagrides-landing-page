import { chromium } from 'playwright';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const output = path.join(root, 'public/assets/pitch/research');
await mkdir(output, { recursive: true });

const survey = JSON.parse(
  await readFile(path.join(root, 'src/data/lagos-rider-survey.json'), 'utf8'),
);
const pitch = JSON.parse(await readFile(path.join(root, 'src/data/pitch.json'), 'utf8'));
const escape = (value) =>
  String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

function frame({ title, subtitle, body, footer, filename }) {
  return `<!doctype html>
  <html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
  <style>
    *{box-sizing:border-box}html,body{margin:0;background:#0a0a0a;color:#e5e5e5;font-family:Arial,sans-serif}
    main{width:1200px;height:720px;padding:48px 56px;position:relative;overflow:hidden;background:radial-gradient(ellipse at 0 0,#103535 0,transparent 56%),#0a0a0a}
    .eyebrow{font-size:14px;font-weight:700;letter-spacing:3px;color:#8fd3d3;text-transform:uppercase}
    h1{font-size:42px;line-height:1.15;margin:16px 0 0;max-width:850px}
    .subtitle{font-size:19px;line-height:1.5;color:#b3b3b3;margin:12px 0 0;max-width:880px}
    .content{margin-top:30px}.footer{position:absolute;bottom:28px;left:56px;right:56px;border-top:1px solid #333;padding-top:14px;color:#a5a5a5;font-size:14px;line-height:1.5}
    .brand{position:absolute;right:56px;top:48px;font-size:24px;font-weight:800;color:#e5e5e5}.brand span{color:#008080}
    .row{display:grid;grid-template-columns:210px 1fr 70px;gap:20px;align-items:center;margin:16px 0;font-size:17px}
    .track{height:20px;background:#202020;border-radius:99px;overflow:hidden}.fill{height:100%;background:#008080;border-radius:99px}.value{text-align:right;font-weight:700;color:#bfe5e5}
    .route{display:grid;grid-template-columns:240px 1fr 58px;gap:18px;align-items:center;margin:10px 0;font-size:14px}.route .track{height:16px}.route .bolt{background:#f59e0b}.route .local{background:#008080}.route .from{color:#e5e5e5}.route .multiple{color:#f59e0b;font-weight:700;text-align:right}
    .legend{display:flex;gap:28px;font-size:14px;color:#b3b3b3;margin:18px 0}.swatch{display:inline-block;width:18px;height:8px;margin-right:8px;background:#008080}.swatch.amber{background:#f59e0b}
  </style></head><body><main>
    <div class="eyebrow">TagRides · Company research</div><div class="brand">tag<span>rides</span></div>
    <h1>${escape(title)}</h1><p class="subtitle">${escape(subtitle)}</p>
    <div class="content">${body}</div><div class="footer">${footer}</div>
  </main></body></html>`;
}

const priorities = survey.demandFactors.slice(0, 3);
const priorityHtml = frame({
  title: 'Price matters. The journey around it matters too.',
  subtitle: `In our July–August 2023 company survey of ${survey.totalResponses} Lagos riders, price was the most frequent priority. Convenience and safety were close behind.`,
  body:
    priorities
      .map(
        (item) =>
          `<div class="row"><span>${escape(item.label)}</span><div class="track"><div class="fill" style="width:${item.percent}%"></div></div><span class="value">${item.percent}%</span></div>`,
      )
      .join('') +
    `<p class="subtitle">${priorities.map((item) => `${item.count} respondents named ${item.label.toLowerCase()}`).join(' · ')}</p>`,
  footer:
    'Company research sample; respondents could select multiple priorities. Not a statistically representative estimate for all Lagos residents.',
  filename: 'rider-priorities.html',
});

const routeExamples = pitch.lagosCost.routes.slice(0, 5);
const maxFare = Math.max(...routeExamples.map((route) => route.boltNaira));
const routeHtml = frame({
  title: 'Same route. Very different purchase.',
  subtitle:
    'Historical company observations from November 2024. A shared passenger place and a dedicated car are different products—not equivalent services or measured TagRides savings.',
  body:
    `<div class="legend"><span><i class="swatch"></i>Shared/public transport range</span><span><i class="swatch amber"></i>Bolt economy</span></div>` +
    routeExamples
      .map(
        (route) =>
          `<div class="route"><span class="from">${escape(route.from)} → ${escape(route.to)}</span><div><div class="track"><div class="fill local" style="width:${(route.maxNaira / maxFare) * 100}%"></div></div><div class="track" style="margin-top:3px"><div class="fill bolt" style="width:${(route.boltNaira / maxFare) * 100}%"></div></div></div><span class="multiple">${(route.boltNaira / route.maxNaira).toFixed(1)}×</span></div>`,
      )
      .join(''),
  footer:
    'Five published examples from company-reported research across 30 routes. Historical observations, not current quotes, market-wide averages or promised fares.',
  filename: 'route-comparison.html',
});

await writeFile(path.join(output, 'rider-priorities.html'), priorityHtml);
await writeFile(path.join(output, 'route-comparison.html'), routeHtml);

const browser = await chromium.launch({
  headless: true,
  ...(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {}),
});
const page = await browser.newPage({
  viewport: { width: 1200, height: 720 },
  deviceScaleFactor: 1,
});
for (const name of ['rider-priorities', 'route-comparison']) {
  await page.goto(`file://${path.join(output, `${name}.html`)}`);
  await page.screenshot({ path: path.join(output, `${name}.png`), type: 'png' });
  console.log(`Rendered ${name}.png`);
}
await browser.close();
