'use client';

import { ComponentProps, ReactNode } from 'react';
import 'swiper/css';
import 'swiper/css/pagination';
import { Mousewheel, Navigation, Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

/**
 * Renders the swiper component on the client side.
 */
function SwiperClient({
  children,
  ...props
}: ComponentProps<typeof Swiper> & { children: ReactNode[] }) {
  return (
    <Swiper modules={[Mousewheel, Pagination, Navigation]} {...props}>
      {children.map((child, index) => (
        <SwiperSlide key={index}>{child}</SwiperSlide>
      ))}
    </Swiper>
  );
}

export default SwiperClient;
