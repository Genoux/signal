import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { pathToFileURL } from 'node:url';

const require = createRequire(import.meta.url);
const projectRoot = join(dirname(new URL(import.meta.url).pathname), '..', '..');

const fontFaces = [
  { family: 'Instrument Sans', pkg: '@fontsource/instrument-sans', file: 'instrument-sans-latin', weights: [400, 500, 600] },
  { family: 'JetBrains Mono', pkg: '@fontsource/jetbrains-mono', file: 'jetbrains-mono-latin', weights: [400, 500, 600] },
];
const localFontHost = 'https://fonts.gstatic.com/signal-local/';

const fontFiles = new Map(
  fontFaces.flatMap(({ pkg, file, weights }) =>
    weights.map((weight) => {
      const fileName = `${file}-${weight}-normal.woff2`;
      return [fileName, join(dirname(require.resolve(`${pkg}/package.json`)), 'files', fileName)];
    }),
  ),
);

const fontFaceCss = fontFaces
  .flatMap(({ family, file, weights }) =>
    weights.map(
      (weight) =>
        `@font-face{font-family:'${family}';font-style:normal;font-weight:${weight};font-display:block;` +
        `src:url(${localFontHost}${file}-${weight}-normal.woff2) format('woff2');}`,
    ),
  )
  .join('\n');

// Pages link Google Fonts; serving the same families from @fontsource keeps renders offline and identical run to run.
export async function routeFonts(page) {
  await page.route('https://fonts.googleapis.com/**', (route) =>
    route.fulfill({ contentType: 'text/css', body: fontFaceCss }),
  );
  await page.route(`${localFontHost}**`, async (route) => {
    const fileName = new URL(route.request().url()).pathname.split('/').pop();
    const filePath = fontFiles.get(fileName);
    if (!filePath) return route.abort();
    return route.fulfill({ contentType: 'font/woff2', body: await readFile(filePath) });
  });
}

export async function openReference(page, { theme }) {
  await routeFonts(page);
  await page.addInitScript(() => {
    try { localStorage.clear(); } catch {}
  });
  await page.goto(`${pathToFileURL(join(projectRoot, 'index.html')).href}?theme=${theme}`);
  await page.evaluate(() => document.fonts.ready);
  // Sticky bars would paint over any specimen taller than the viewport once the screenshot scrolls to it.
  await page.addStyleTag({ content: '.ref-bar, .jump { position: static; }' });
}

export const themes = ['signal', 'fog'];
