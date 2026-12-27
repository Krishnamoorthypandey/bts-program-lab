import { readFileSync } from 'node:fs';
import { expect, test, type Page } from '@playwright/test';

const STEPS = 17;
async function noOverflow(page: Page, where: string): Promise<void> {
  const extra = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(extra, `${where} must not scroll sideways`).toBeLessThanOrEqual(0);
}
let errors: string[] = [];
test.beforeEach(({ page }) => {
  errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => (m.type() === 'error' ? errors.push(m.text()) : undefined));
});
test.afterEach(() => expect(errors).toEqual([]));

test('every page opens, has a title and fits the screen', async ({ page }) => {
  await page.goto('./');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Learn to run');
  const seen = new Set<string>();
  const queue = ['#/', '#/learn', '#/practice', '#/tools', '#/templates', '#/reference', '#/plan'];
  while (queue.length) {
    const hash = queue.shift() ?? '';
    if (seen.has(hash)) continue;
    seen.add(hash);
    await page.evaluate((h) => {
      location.hash = h;
    }, hash);
    await expect(page).toHaveURL(new RegExp(`${hash}$`));
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await noOverflow(page, hash);
    const found = await page
      .locator('a[href^="#/"]')
      .evaluateAll((a) => a.map((x) => x.getAttribute('href') ?? ''));
    queue.push(...found.filter((h) => !seen.has(h)));
  }
  expect(seen.size).toBeGreaterThanOrEqual(64);
});

test('a lesson is read, checked and finished, and the progress stays', async ({ page }) => {
  await page.goto('./#/learn/role');
  const quiz = page.getByRole('region', { name: 'Quiz' });
  const questions = quiz.getByRole('group');
  for (let i = 0; i < (await questions.count()); i++) {
    await questions.nth(i).getByRole('button').first().click();
    await expect(questions.nth(i).getByRole('status')).toBeVisible();
  }
  await expect(quiz.getByText(/of \d right/)).toBeVisible();
  await page.getByRole('button', { name: 'Mark lesson as finished' }).click();
  await page.reload();
  await expect(page.getByRole('button', { name: 'Mark as not finished' })).toBeVisible();
  await page.getByRole('link', { name: /^Next lesson/ }).click();
  await expect(page.getByRole('heading', { level: 1 })).toContainText('ISRO');
  expect(await page.evaluate(() => scrollY)).toBe(0);
  await page.goto('./#/');
  await expect(page.getByText('1 of 20')).toBeVisible();
});

test('the simulator can be played to the end and continues after a reload', async ({ page }) => {
  await page.goto('./#/practice/simulator');
  for (let i = 0; i < STEPS; i++) {
    await expect(page.getByText(`Decision ${i + 1} of ${STEPS}`)).toBeVisible();
    await page.getByRole('group', { name: 'Your decision' }).getByRole('button').first().click();
    await expect(page.getByText('Learn:')).toBeVisible();
    if (i === 3) {
      await page.reload();
      await expect(page.getByText('Learn:')).toBeVisible();
    }
    await noOverflow(page, `decision ${i + 1}`);
    await page.getByRole('button', { name: /Next decision|See the result/ }).click();
  }
  await expect(page.getByRole('heading', { name: /^Result: / })).toBeVisible();
  await expect(page.locator('.review > li')).toHaveCount(STEPS);
  page.once('dialog', (d) => void d.accept());
  await page.getByRole('button', { name: 'Start the project again' }).click();
  await expect(page.getByText(`Decision 1 of ${STEPS}`)).toBeVisible();
});

test('tools calculate and keep the data', async ({ page }) => {
  await page.goto('./#/tools/ld');
  await page.getByLabel(/^Delay/).fill('8');
  await expect(page.locator('.stat', { hasText: 'Deduction' })).toContainText('₹0.80 lakh');
  await page.goto('./#/tools/schedule');
  await page.getByLabel('Days, task 1', { exact: true }).fill('40');
  await page.getByLabel('After (IDs), task 1', { exact: true }).fill('K');
  await expect(page.getByRole('alert')).toBeVisible();
  await page.getByLabel('After (IDs), task 1', { exact: true }).fill('');
  await expect(page.getByText('Project duration')).toBeVisible();
  await page.goto('./#/tools/risk');
  await page.getByRole('button', { name: 'Add risk' }).click();
  await page.getByLabel('ID, risk 5', { exact: true }).fill('K-5');
  await page.getByLabel('L 1–5, risk 5').fill('5');
  await page.getByLabel('I 1–5, risk 5').fill('5');
  await page.reload();
  await expect(page.locator('.heat .high', { hasText: 'K-5' })).toBeVisible();
  const [file] = await Promise.all([
    page.waitForEvent('download'),
    page.getByRole('button', { name: 'Download for Excel' }).click(),
  ]);
  expect(readFileSync(await file.path(), 'utf8')).toContain('K-5');
});

test('drills, templates, search and glossary work', async ({ page }) => {
  await page.goto('./#/practice/drill-spec');
  await page
    .getByRole('group', { name: 'Answer for sentence 1', exact: true })
    .getByRole('button', { name: 'Not verifiable' })
    .click();
  await expect(page.getByText('1 right of 1 answered.')).toBeVisible();
  await page.goto('./#/templates/qap');
  const [file] = await Promise.all([
    page.waitForEvent('download'),
    page.getByRole('button', { name: 'Download for Word' }).click(),
  ]);
  expect(file.suggestedFilename()).toBe('qap.doc');
  expect(readFileSync(await file.path(), 'utf8')).toContain('hold point');
  await page.getByRole('searchbox', { name: /^Search/ }).fill('waiver');
  await page.keyboard.press('Enter');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('waiver');
  await noOverflow(page, 'search');
  await page.locator('.rows a', { hasText: 'Deviation or waiver request' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Deviation or waiver request');
  await page.goto('./#/reference/glossary');
  await page.getByLabel('Find a term').fill('xyz');
  await expect(page.getByText('No term contains')).toBeVisible();
});

test('settings: colours, backup and delete', async ({ page }) => {
  await page.goto('./#/plan');
  await page.getByRole('checkbox').first().check();
  await page.getByRole('button', { name: 'Settings' }).click();
  await page.getByLabel('Colours').selectOption('dark');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  const [file] = await Promise.all([
    page.waitForEvent('download'),
    page.getByRole('button', { name: 'Save a backup' }).click(),
  ]);
  const path = await file.path();
  page.once('dialog', (d) => void d.accept());
  await page.getByRole('button', { name: 'Delete my data' }).click();
  await expect(page.getByRole('checkbox').first()).not.toBeChecked();
  const input = page.locator('input[type=file]');
  await input.setInputFiles({ name: 'x.json', mimeType: 'application/json', buffer: Buffer.from('{"a":1}') });
  await expect(page.getByText('This file is not a backup')).toBeVisible();
  await input.setInputFiles({ name: 'b.json', mimeType: 'application/json', buffer: readFileSync(path) });
  await expect(page.getByText('The backup is loaded.')).toBeVisible();
  await expect(page.getByRole('checkbox').first()).toBeChecked();
});
