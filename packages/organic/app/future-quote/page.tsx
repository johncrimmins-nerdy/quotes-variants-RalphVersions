import fetchFutureQuoteData from '@nrdy-marketing-engine/future-quote/src/helpers/fetch-future-quote-data';
import getAudiencePath from '@nrdy-marketing-engine/future-quote/src/helpers/get-audience-path';
import NspContainers from '@nrdy-marketing-engine/nsp-component/src/nsp-containers';
import NspDataWrapper from '@nrdy-marketing-engine/nsp/src/nsp-data-wrapper';
import NspProvider from '@nrdy-marketing-engine/nsp/src/nsp-provider';
import { headers } from 'next/headers';
import { notFound, redirect } from 'next/navigation';
import AbTestCookieSetter from '../ab-testing/ab-test-cookie-setter';
import nmePageFetch from '../nme-page-fetch';

export { default as generateMetadata } from '@nrdy-marketing-engine/head/src/generate-nsp-meta-data';

async function nspPageExists(slug: string): Promise<Boolean> {
  const data = new NspDataWrapper(
    await nmePageFetch({
      modelSlugTuple: ['nme_page', slug],
    })
  );
  return Boolean(data.page?.body);
}

export default async function Page() {
  const nspData = new NspDataWrapper(await nmePageFetch());
  if (!nspData.page?.body) return notFound();

  const leadId = headers().get('x-nme-param-lead_id');
  const clientId = headers().get('x-nme-param-client_id');
  const generateQuote = headers().get('x-nme-param-generate_quote') === 'true';

  let [quotes, lead] = [null, null];

  try {
    [quotes, lead] = await fetchFutureQuoteData(leadId, clientId, generateQuote);
  } catch (err) {
    if (clientId || leadId) {
      const urlParams = leadId ? `?lead_id=${leadId}` : `?client_id=${clientId}`;
      return redirect(`${process.env.NEXT_PUBLIC_VT_WWW_ENDPOINT}/quotes/${urlParams}&rc=off`);
    }
  }

  const path = headers().get('x-nme-path') || '/';
  const audiencePath = getAudiencePath(lead);
  const redirectPath = path.match(/^(\/nme)?\/[^/]*/)[0] + audiencePath;

  if (redirectPath !== path) {
    // only redirect if an NME page exists for the audience
    if (await nspPageExists(redirectPath.replace(/^(\/nme)?\//, ''))) {
      // redirect with query params and url endpoint
      const redirectUrl =
        process.env.NEXT_PUBLIC_VT_WWW_ENDPOINT +
        [redirectPath, headers().get('x-nme-params')].filter((x) => x).join('?');
      return redirect(redirectUrl);
    }
  }

  return (
    <NspProvider value={nspData.nspData}>
      <NspContainers items={nspData.body} {...{ lead, quotes }} />
      <AbTestCookieSetter nspData={nspData.nspData} />
    </NspProvider>
  );
}
