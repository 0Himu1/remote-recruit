import { expect, test } from '@playwright/test';

const viewports = [320, 375, 768, 1024, 1440, 1920];

for (const width of viewports) {
  test.describe(`${width}px viewport`, () => {
    test.use({ viewport: { width, height: 900 } });

    test('contains responsive content without horizontal overflow', async ({ page }) => {
      await page.goto('/');
      await page.locator('footer').scrollIntoViewIfNeeded();

      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      const overflowSources = await page.evaluate(() =>
        [...document.querySelectorAll('body *')]
          .map((element) => {
            const box = element.getBoundingClientRect();
            return {
              className: typeof element.className === 'string' ? element.className : '',
              left: Math.round(box.left),
              right: Math.round(box.right),
              tag: element.tagName,
            };
          })
          .filter(
            ({ left, right }) => left < -1 || right > document.documentElement.clientWidth + 1,
          )
          .slice(0, 10),
      );
      expect(overflow, JSON.stringify(overflowSources)).toBeLessThanOrEqual(1);

      const containedSelectors = [
        '#pricing article',
        '[aria-label="RemoteRecruit premium membership features and upcoming PayPal payment"]',
        'footer',
      ];

      for (const selector of containedSelectors) {
        const boxes = await page.locator(selector).evaluateAll((elements) =>
          elements.map((element) => {
            const box = element.getBoundingClientRect();
            return { left: box.left, right: box.right };
          }),
        );

        for (const box of boxes) {
          expect(box.left).toBeGreaterThanOrEqual(-1);
          expect(box.right).toBeLessThanOrEqual(width + 1);
        }
      }

      await expect(page.locator('footer [aria-label="Social media"]')).toBeVisible();
    });
  });
}

test('every active in-page link resolves to an existing target', async ({ page }) => {
  await page.goto('/');

  const unresolved = await page
    .locator('a[href^="#"]')
    .evaluateAll((links) =>
      links
        .map((link) => link.getAttribute('href'))
        .filter((href) => href && href !== '#' && !document.querySelector(href)),
    );

  expect(unresolved).toEqual([]);
});

test('pricing navigation resolves and FAQ disclosure works', async ({ page }) => {
  await page.goto('/');

  await page.locator('#pricing a[href="#pricing"]').first().click();
  await expect(page).toHaveURL(/#pricing$/);
  await expect(page.locator('#pricing')).toBeInViewport();

  const disclosure = page.getByRole('button', { name: 'More Questions' });
  await disclosure.click();
  await expect(page.getByRole('button', { name: 'Fewer Questions' })).toHaveAttribute(
    'aria-expanded',
    'true',
  );
  await expect(page.locator('#additional-faqs')).toBeVisible();
  await expect(page.getByText('Can I apply for jobs from anywhere?')).toBeVisible();
});

test('reduced-motion preference disables smooth scrolling and entrance movement', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');

  const motionState = await page
    .locator('[data-motion-section]')
    .first()
    .evaluate((element) => ({
      scrollBehavior: getComputedStyle(document.documentElement).scrollBehavior,
      transform: getComputedStyle(element).transform,
      transitionDuration: getComputedStyle(element).transitionDuration,
    }));

  expect(motionState.scrollBehavior).toBe('auto');
  expect(motionState.transform).toBe('none');
  expect(['0s', '0.00001s', '1e-05s']).toContain(motionState.transitionDuration);
});
