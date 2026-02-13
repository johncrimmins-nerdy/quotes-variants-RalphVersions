import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import Reviews from './reviews';

jest.mock('../svg/star.svg?svgr', () => 'vt-star');
jest.mock('./grid-layout', () => 'vt-grid-layout');

const reviewItems = [
  {
    starRating: 4,
    reviewerName: 'VT',
    reviewerLocation: 'St. Louis',
    content: 'content',
  },
];

describe('Reviews Component', () => {
  it('should render with review items', async () => {
    const { container } = render(<Reviews reviewItems={reviewItems} />);
    expect(container.firstChild).toMatchSnapshot();
    expect(screen.getByText('Parents & students love Varsity Tutors.')).toBeInTheDocument();
    expect(container.querySelectorAll('vt-grid-layout').length).toEqual(1);
    expect(container.querySelectorAll('vt-star').length).toEqual(5);
    [...Array(4)].forEach((item, index) => {
      expect(container.querySelectorAll('vt-star')[index]).toHaveAttribute(
        'classname',
        'fill-yellow-500'
      );
    });
    expect(container.querySelectorAll('vt-star')[4]).toHaveAttribute('classname', 'fill-gray-300');
  });
});
