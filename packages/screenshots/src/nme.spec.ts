// @ts-nocheck // playwright typescript errors on CI
import { test } from '@playwright/test';
import percySnapshot from '@percy/playwright';
import axios from 'axios';

test('All NME pages', async ({ page }, { project }) => {
  if (!process.env.DATOCMS_API_TOKEN) {
    throw 'DATOCMS_API_TOKEN env variable is missing, please obtain the Content token from https://nerdy.admin.datocms.com/admin/access_tokens';
  }

  // Get all published slugs of NME pages
  const response = await axios({
    url: 'https://graphql.datocms.com',
    method: 'POST',
    data: {
      query: 'query MyQuery { allNmePages { slug } }',
      variables: '{}',
    },
    headers: {
      Authorization: `Bearer ${process.env.DATOCMS_API_TOKEN}`,
      'Content-Type': 'application/json',
      Accept: '*/*',
    },
  });

  // Loop through all slugs
  for (const { slug } of response.data.data.allNmePages) {
    // Load the page
    await page.goto(`/nme/${slug}`);

    // Take a screenshot
    await percySnapshot(page, `${project.name} / ${slug}`, { widths: [page.viewportSize().width] });
  }
});
