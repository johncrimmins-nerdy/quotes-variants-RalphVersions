// @ts-nocheck // playwright typescript errors on CI
import { test } from '@playwright/test';
import percySnapshot from '@percy/playwright';

test('should show 404 page for missing pages', async ({ page }, { project }) => {
  await page.goto('/missing-page');
  await percySnapshot(page, `${project.name} / 404`, { widths: [page.viewportSize().width] });
});
