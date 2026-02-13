import { getAllByRole, getByText, render } from '@testing-library/react';
import { HelpPage } from '../@types/help-page';
import HelpPagesIndex from './help-pages-index';

jest.mock('@nrdy-marketing-engine/use-media-query', () => ({
  useMediaQuery: jest.fn().mockReturnValue([true, jest.fn()]),
}));

describe('HelpPagesIndex', () => {
  const helpPages: HelpPage[] = [
    {
      slug: 'finding-the-area-of-a-circle',
      title: 'Finding the Area of a Circle',
    },
    {
      slug: 'drawing-graphs',
      title: 'Drawing Graphs',
    },
    {
      slug: '1-2-3',
      title: '1 2 3',
    },
  ];

  it('renders the Index for help pages', async () => {
    const { container } = render(<HelpPagesIndex helpPages={helpPages} />);

    expect(getByText(container, '1 2 3')).toBeInTheDocument();
    expect(getByText(container, 'Concept Review Topics')).toBeInTheDocument();
    expect(getByText(container, 'Finding the Area of a Circle')).toBeInTheDocument();
    expect(getByText(container, 'Drawing Graphs')).toBeInTheDocument();
  });

  it('renders an index of links', async () => {
    const { container } = render(<HelpPagesIndex helpPages={helpPages} />);

    const indexLinks = getAllByRole(container, 'link').map((link) => link.textContent);
    expect(indexLinks).toContain('#');
    expect(indexLinks).toContain('D');
    expect(indexLinks).toContain('F');
    expect(indexLinks).not.toContain('E');
  });
});
