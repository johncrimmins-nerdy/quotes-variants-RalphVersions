import { render } from '@testing-library/react';
import { CmsResult } from './fetch-nsp-data';
import { useNspContext } from './nsp-context';
import NspProvider from './nsp-provider';

describe('useNspContext', () => {
  it('provides access to NspData', () => {
    function TestComponent() {
      const nspData = useNspContext();
      return <>{nspData.page.slug}</>;
    }

    const nspData: CmsResult = {
      nmePage: {
        abTests: [],
        body: [],
        indexable: true,
        seoMetadata: {
          description: '',
          title: '',
        },
        slug: 'page',
      },
    };

    const { container } = render(
      <NspProvider value={nspData}>
        <TestComponent />
      </NspProvider>
    );

    expect(container.textContent).toEqual('page');
  });
});
