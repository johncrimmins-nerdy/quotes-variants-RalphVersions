import { render } from '@testing-library/react';
import CarouselContainer from '.';
import useCarouselData from '../../hooks/use-carousel-data';
import { CarouselItemSearch, CarouselSubjectSearch } from '../../types/carousel-container';

jest.mock('../../hooks/use-carousel-data');
jest.mock('./item-carousel-container', () => 'vt-item-carousel-container');
jest.mock('./subject-skills-carousel-container', () => 'vt-subject-skills-carousel-container');

describe('CarouselContainer', () => {
  it('renders an ItemSearch carousel', () => {
    (useCarouselData as jest.Mock).mockReturnValue({
      data: {
        items: [],
        total: 0,
      },
    });

    const search: CarouselItemSearch = {
      __typename: 'ItemSearchRecord',
      atoms: [],
      businessUnits: [],
      filters: {},
      grades: [],
      parentTags: [],
      productType: '',
      query: 'Math',
      size: 0,
      subjects: [],
    };

    const { container } = render(<CarouselContainer search={[search]} />);
    expect(container.querySelector('vt-item-carousel-container')).toBeInTheDocument();
  });

  it('renders a SubjectSearch carousel', () => {
    (useCarouselData as jest.Mock).mockReturnValue({
      data: [],
    });

    const search: CarouselSubjectSearch = {
      __typename: 'SubjectSearchRecord',
      atoms: [],
      subject: 'Math',
    };

    const { container } = render(<CarouselContainer search={[search]} />);
    expect(container.querySelector('vt-subject-skills-carousel-container')).toBeInTheDocument();
  });
});
