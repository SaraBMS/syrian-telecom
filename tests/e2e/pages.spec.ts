import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { allPaths } from '../../lib/routes';

/** Fail the test on any uncaught error or console error (hydration mismatches show up here). */
function watchErrors(page: Page) {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));
  page.on('console', (m) => {
    if (m.type() === 'error' && !/Failed to load resource|cdn\.syriantelecom/.test(m.text())) errors.push(`console: ${m.text()}`);
  });
  return errors;
}

for (const lang of ['ar', 'en'] as const) {
  test.describe(`every page renders (${lang})`, () => {
    for (const path of allPaths()) {
      test(path, async ({ page }) => {
        const errors = watchErrors(page);
        const url = path === '/' ? `/${lang}` : `/${lang}${path}`;
        const res = await page.goto(url);
        expect(res?.status(), url).toBe(200);
        await expect(page.locator('html')).toHaveAttribute('lang', lang);
        await expect(page.locator('html')).toHaveAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
        await expect(page.locator('h1').first()).toBeVisible();
        await expect(page).toHaveTitle(/.+/);
        // no horizontal scroll (mobile layouts)
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
        expect(overflow, 'horizontal overflow in px').toBeLessThanOrEqual(1);
        expect(errors).toEqual([]);
      });
    }
  });
}

test.describe('accessibility (axe, WCAG 2.1 AA)', () => {
  const key = ['/', '/availability', '/e-services/bill', '/support/complaint', '/support/track', '/account', '/internet/compare', '/news'];
  for (const path of key) {
    test(path, async ({ page }) => {
      await page.goto(path === '/' ? '/ar' : `/ar${path}`);
      const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
      const serious = violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
      expect(serious.map((v) => `${v.id}: ${v.help} (${v.nodes.length})`)).toEqual([]);
    });
  }
});

test.describe('routing', () => {
  test('unknown pages are a real localised 404', async ({ page }) => {
    const res = await page.goto('/en/this-page-does-not-exist');
    expect(res?.status()).toBe(404);
    await expect(page.getByRole('heading', { level: 1 })).toContainText('couldn’t find');
    expect((await page.goto('/ar/internet/fibernet/unknown-tier'))?.status()).toBe(404);
  });

  test('a URL without a language is redirected', async ({ page }) => {
    await page.goto('/support/faq');
    await expect(page).toHaveURL(/\/(ar|en)\/support\/faq$/);
  });

  test('the language switch keeps the page and query', async ({ page, isMobile }) => {
    await page.goto('/ar/support/track?ref=AB1234');
    if (isMobile) {
      await page.locator('.site-header__menu').click();
      await page.locator('#mobile-sheet a[lang="en"]').click();
    } else {
      await page.locator('.site-header__lang').click();
    }
    await expect(page).toHaveURL(/\/en\/support\/track\?ref=AB1234$/);
    await expect(page.locator('html')).toHaveAttribute('dir', 'ltr');
  });

  test('sitemap and robots are served', async ({ request }) => {
    const sm = await request.get('/sitemap.xml');
    expect(sm.ok()).toBe(true);
    expect(await sm.text()).toContain('/en/internet/fibernet/vip');
    const robots = await (await request.get('/robots.txt')).text();
    expect(robots).toContain('Disallow: /'); // preview builds are never indexed
  });
});
