import {
  ResolveAbTestAppRouterResult,
  resolveAbTestAppRouter,
} from '@nrdy-marketing-engine/ab-test/src/resolve-ab-test-app-router';
import { cookies, headers } from 'next/headers';
import { cache } from 'react';

const reactCachedGetAbTesting = cache(
  async (
    abTestsJSON: string,
    searchParamsString: string
  ): Promise<Partial<ResolveAbTestAppRouterResult>> => {
    const abTests = JSON.parse(abTestsJSON);
    const searchParams = Object.fromEntries(new URLSearchParams(searchParamsString));
    const requestHeaders = headers();
    const requestCookies = cookies();

    return resolveAbTestAppRouter({
      abTests,
      cookies: requestCookies,
      headers: requestHeaders,
      query: searchParams,
    });
  }
);

export default reactCachedGetAbTesting;
