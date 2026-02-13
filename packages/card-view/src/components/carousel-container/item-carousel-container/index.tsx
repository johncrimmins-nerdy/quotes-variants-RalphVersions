import type { ItemSearchResultItem } from '@nrdy-marketing-engine/search/@types/item-search-result';

import getThumbnailUrl from '@nrdy-marketing-engine/card-view/src/helpers/get-thumbnail-url';
import Carousel from '../../carousel';
import CarouselCard from '../../carousel-card';

function ItemCarouselContainer({ data }: { data: ItemSearchResultItem[] }) {
  return (
    <Carousel equalHeights pagination spaceBetween={24}>
      {data
        ? data.map((result, index) => (
            <CarouselCard
              clickable
              href={result.details_page}
              imageSrc={
                result.images?.product?.path ||
                result.images?.hero?.path ||
                getThumbnailUrl({ variation: index + 1 })
              }
              key={result.id}
              title={result.title}
            />
          ))
        : [...Array(3)].map((_, index) => <CarouselCard imageSrc="" key={index} skeleton />)}
    </Carousel>
  );
}

export default ItemCarouselContainer;
