/* eslint-disable react/display-name */

import { render, screen, waitFor } from '@testing-library/react';
import { mockLazyDynamicPageContentProps } from '../../__fixtures__/gallery-pages';
import LazyDynamicPageContent from './lazy-dynamic-page-content';

function WithChildren(text) {
  return ({ children }) => (
    <>
      {text}
      <div>{children}</div>
    </>
  );
}

jest.mock('../../components/gallery', () => () => <div>Gallery</div>);
jest.mock('../../components/dropdowns/intl-light-dropdown', () => () => <div>Dropdowns</div>);
jest.mock('../../../component-group', () => WithChildren('Component Group'));
jest.mock('../../components/intro-text', () => WithChildren('Intro Text'));
jest.mock('../../components/bottom-cta', () => WithChildren('Bottom CTA'));
jest.mock('@nrdy-marketing-engine/internal-links/src/link-containers', () => () => (
  <div>Link Containers</div>
));
jest.mock('@nrdy-marketing-engine/grid-container/src/grid-container', () => () => (
  <div>Grid Container</div>
));
jest.mock('../../components/mce-content', () => () => <div>MCE Content</div>);
jest.mock('@nrdy-marketing-engine/lazy/src/lazy-section', () => WithChildren('Lazy Section'));

const mockLazyDynamicPageContentPropsIntlLight = {
  ...mockLazyDynamicPageContentProps,
  locale: 'Kentucky',
  localeId: 1,
};

describe('<LazyDynamicPageContent />', () => {
  it('shows the lazy load section components', async () => {
    render(<LazyDynamicPageContent {...mockLazyDynamicPageContentPropsIntlLight} />);

    await waitFor(() => {
      expect(screen.getByText(/Lazy Section/i)).toBeInTheDocument();
      expect(screen.getByText('Gallery')).toBeInTheDocument();
      expect(screen.getByText('Dropdowns')).toBeInTheDocument();
      expect(screen.getByText('Component Group')).toBeInTheDocument();
      expect(screen.getByText('Intro Text')).toBeInTheDocument();
      expect(screen.getByText('Bottom CTA')).toBeInTheDocument();
      expect(screen.getByText('Link Containers')).toBeInTheDocument();
      expect(screen.getByText('Grid Container')).toBeInTheDocument();
    });
  });
});
