import { ItemSearchResultItem } from '@nrdy-marketing-engine/search/@types/item-search-result';
import { render, screen } from '@testing-library/react';
import ItemCarouselContainer from '.';

describe('ItemCarouselContainer', () => {
  const data: ItemSearchResultItem[] = [
    {
      id: '1',
      title: 'Test Course',
    } as any,
  ];

  it('renders a course carousel', () => {
    render(<ItemCarouselContainer data={data} />);
    expect(screen.getByText('Test Course')).toBeInTheDocument();
  });

  it('renders 3 skeleton carousel cards while waiting', () => {
    const { container } = render(<ItemCarouselContainer data={null} />);
    expect(container.querySelectorAll('.swiper-slide')).toHaveLength(3);
  });
});
