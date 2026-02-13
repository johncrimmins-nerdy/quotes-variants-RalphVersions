import { useMediaQuery } from '@nrdy-marketing-engine/use-media-query';
import '@testing-library/jest-dom';
import { render } from '@testing-library/react';
import { buildLinkList } from '../fixtures/link-list';
import ColumnsMobileAccordion from './columns-mobile-accordion';

jest.mock('@nrdy-marketing-engine/use-media-query', () => ({
  useMediaQuery: jest.fn().mockReturnValue([true, jest.fn()]),
}));
const mediaQuerySpy = useMediaQuery as jest.MockedFunction<typeof useMediaQuery>;

describe('ColumnsMobileAccordion', () => {
  const columns = [
    {
      heading: 'Heading 1',
      content: [{ text: 'Link 1', href: '/link1' }],
    },
    {
      heading: 'Heading 2',
      content: [{ text: 'Link 2', href: '/link2' }],
    },
    {
      heading: 'Structured text column',
      content: buildLinkList([{ text: 'Link 3', href: '/link3' }]),
    },
  ];

  describe('on desktop screen', () => {
    beforeEach(() => {
      mediaQuerySpy.mockImplementation(() => [true]);
    });

    it('renders the columns as a grid', async () => {
      const { queryAllByText } = render(<ColumnsMobileAccordion columns={columns} />);

      expect(queryAllByText('Heading 1')[0]).toBeVisible();
      expect(queryAllByText('Link 1')[0]).toBeVisible();
      expect(queryAllByText('Link 2')[0]).toBeVisible();
      expect(queryAllByText('Link 3')[0]).toBeVisible();
    });
  });

  describe('on mobile screen', () => {
    beforeEach(() => {
      mediaQuerySpy.mockImplementation(() => [false]);
    });

    it('renders the columns as an accordion', async () => {
      const { queryAllByText } = render(<ColumnsMobileAccordion columns={columns} />);

      expect(queryAllByText('Heading 1')[1].parentElement.classList).toContain('dropdown-arrow');
    });
  });
});
