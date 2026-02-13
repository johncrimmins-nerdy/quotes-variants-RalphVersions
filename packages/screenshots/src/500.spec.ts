// @ts-nocheck // playwright typescript errors on CI
import { test } from '@playwright/test';
import percySnapshot from '@percy/playwright';

test('should show 500 page for server errors', async ({ page }, { project }) => {
  // Note, this isn't really throwing an error, because we don't have the ability (it seems)
  // to connect to the webServer and mock its internal server-side functions. So unless we
  // have a way to make an error happen we have to just load the 500 page explicitly.
  await page.goto('/500');
  await percySnapshot(page, `${project.name} / 500`, { widths: [page.viewportSize().width] });
});
