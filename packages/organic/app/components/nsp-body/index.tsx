import type { CmsResult } from '@nrdy-marketing-engine/nsp';

import NspContainers from '@nrdy-marketing-engine/nsp-component/src/nsp-containers';
import NspDataWrapper from '@nrdy-marketing-engine/nsp/src/nsp-data-wrapper';
import NspProvider from '@nrdy-marketing-engine/nsp/src/nsp-provider';

/**
 * Sets up an NspProvider and containers to render the body of an NSP page on the client.
 */
function NspBody({ nspData }: { nspData: CmsResult }) {
  return (
    <NspProvider value={nspData}>
      <NspContainers items={new NspDataWrapper(nspData).body} />
    </NspProvider>
  );
}

export default NspBody;
