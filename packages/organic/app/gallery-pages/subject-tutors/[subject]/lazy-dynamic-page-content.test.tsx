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

jest.mock('../../../component-group', () => WithChildren('Component Group'));
jest.mock('../../components/intro-text', () => WithChildren('Intro Text'));
jest.mock('../../components/bottom-cta', () => WithChildren('Bottom CTA'));
jest.mock('../../components/gallery', () => () => <div>Gallery</div>);
jest.mock('../../components/dropdowns', () => () => <div>Dropdowns</div>);
jest.mock('@nrdy-marketing-engine/internal-links/src/link-containers', () => () => (
  <div>Link Containers</div>
));
jest.mock('@nrdy-marketing-engine/grid-container/src/grid-container', () => () => (
  <div>Grid Container</div>
));
jest.mock('../../components/reviews', () => () => <div>Reviews</div>);
jest.mock('../../components/mce-content', () => () => <div>MCE Content</div>);
jest.mock('@nrdy-marketing-engine/lazy/src/lazy-section', () => WithChildren('Lazy Section'));

describe('<LazyDynamicPageContent />', () => {
  it('lazy loads the dynamically imported components when intersecting', async () => {
    render(<LazyDynamicPageContent {...mockLazyDynamicPageContentProps} />);

    await waitFor(() => {
      expect(screen.getByText(/Lazy Section/i)).toBeInTheDocument();
      expect(screen.getByText('Gallery')).toBeInTheDocument();
      expect(screen.getByText('Dropdowns')).toBeInTheDocument();
      expect(screen.getByText('Component Group')).toBeInTheDocument();
      expect(screen.getByText('Link Containers')).toBeInTheDocument();
      expect(screen.getByText('Intro Text')).toBeInTheDocument();
      expect(screen.getByText('Grid Container')).toBeInTheDocument();
      expect(screen.getByText('Reviews')).toBeInTheDocument();
      expect(screen.getByText('Bottom CTA')).toBeInTheDocument();
      expect(screen.getByText('MCE Content')).toBeInTheDocument();
    });
  });
});
