import { test } from '@playwright/test';

/** Makes the pictures for the README: npm run screenshots */
test.skip(({ isMobile }) => !process.env.SCREENSHOTS || isMobile, 'only when pictures are needed');
test.use({ deviceScaleFactor: 2, colorScheme: 'light' });

const PAGES: [name: string, hash: string][] = [
  ['home', '#/'],

  ['simulator', '#/practice/simulator'],
  ['schedule', '#/tools/schedule'],
];
for (const [name, hash] of PAGES)
  test(name, async ({ page }, info) => {
    await page.goto(`./${hash}`);
    if (name === 'simulator') {
      await page.getByRole('button', { name: 'Send a written query' }).click();
      await page.getByRole('button', { name: 'Next decision' }).click();
    }
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: `docs/${name}-${info.project.name}.png` });
  });
