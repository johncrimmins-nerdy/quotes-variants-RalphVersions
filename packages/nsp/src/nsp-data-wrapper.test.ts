import { CmsResult } from './fetch-nsp-data';
import NspDataWrapper from './nsp-data-wrapper';

describe('NspDataWrapper', () => {
  it('provides getter shortcuts to useful properties', () => {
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
        leadForm: {
          slug: 'form',
        },
        _locales: ['en', 'en_CA', 'en_GB'],
      },
    };

    const wrapper = new NspDataWrapper(nspData);
    expect(wrapper.locales).toEqual(['en', 'en_CA', 'en_GB']);
    expect(wrapper.page.slug).toEqual('page');
    expect(wrapper.leadForm.slug).toEqual('form');
    expect(wrapper.body).toEqual([]);
  });

  it('works with nothing', () => {
    const wrapper = new NspDataWrapper(null);
    expect(wrapper.page).toBeUndefined();
    expect(wrapper.leadForm).toBeUndefined();
  });

  it('works when both nmePage and page are set', () => {
    const nspData: CmsResult = {
      page: {} as any,
      nmePage: {
        abTests: [],
        body: [],
        indexable: true,
        seoMetadata: {
          description: '',
          title: '',
        },
        slug: 'page',
        leadForm: {
          slug: 'form',
        },
      },
    };

    const wrapper = new NspDataWrapper(nspData);
    expect(wrapper.page.slug).toEqual('page');
    expect(wrapper.leadForm.slug).toEqual('form');
  });

  it('knows what type of page it is', () => {
    const nspData: CmsResult = {
      nmePage: {} as any,
    };

    const wrapper = new NspDataWrapper(nspData);
    expect(wrapper.model).toEqual('nme_page');

    const nspData2: CmsResult = {
      page: {} as any,
    };

    const wrapper2 = new NspDataWrapper(nspData2);
    expect(wrapper2.model).toEqual('page');

    const nspData3: CmsResult = {
      ppcPage: {} as any,
    };

    const wrapper3 = new NspDataWrapper(nspData3);
    expect(wrapper3.model).toEqual('ppc_page');

    const nspData4: CmsResult = {};

    const wrapper4 = new NspDataWrapper(nspData4);
    expect(wrapper4.model).toEqual(null);
  });
});
