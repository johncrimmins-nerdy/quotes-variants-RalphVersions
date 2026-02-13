import fetchRootPages from '@nrdy-marketing-engine/organic/src/hotmath/fetch-root-pages';
import { render } from '@testing-library/react';
import AsyncIndexPage from '.';

jest.mock('@nrdy-marketing-engine/organic/src/hotmath/fetch-root-pages', () =>
  jest.fn().mockResolvedValue({
    allHotmathPages: [{ slug: '/path', title: 'Page' }],
  })
);

jest.mock('@nrdy-marketing-engine/hotmath/src/help-pages-index', () => 'vt-help-pages-index');

describe('<AsyncIndexPage />', () => {
  it('renders the index page asynchronously with server data', async () => {
    render(await AsyncIndexPage());
    expect(fetchRootPages).toHaveBeenCalled();
    expect(document.querySelector('vt-help-pages-index')).toBeInTheDocument();
  });
});
