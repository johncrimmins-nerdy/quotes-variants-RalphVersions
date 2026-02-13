'use client';

import * as styles from './index.css';

import Carousel from '@nrdy-marketing-engine/card-view/src/components/carousel';
import { Lead } from '@nrdy-marketing-engine/cart/@types/me';
import { DeviceType, useDeviceType } from '@nrdy-marketing-engine/use-device-type';
import clsx from 'clsx';
import { useMemo } from 'react';
import { MembershipPlan } from '../../types';
import MembershipPlanCarouselItem from '../membership-plan-carousel-item';

const CAROUSEL_MIN_ITEMS = 4;

interface DynamicCarouselProps {
  header?: React.ReactNode;
  itemButtonText: string;
  items: MembershipPlan[];
  lead?: Lead;
  withCollateral?: boolean;
}

const MembershipPlanCarousel = ({
  header,
  items,
  itemButtonText,
  withCollateral,
  lead,
}: DynamicCarouselProps) => {
  const carouselItems = useMemo(
    () =>
      items.map((plan) => (
        <MembershipPlanCarouselItem
          itemButtonText={itemButtonText}
          key={plan.itemCatalogId}
          lead={lead}
          plan={plan}
        />
      )),
    [itemButtonText, items, lead]
  );

  return useDeviceType() === DeviceType.Mobile && items.length < CAROUSEL_MIN_ITEMS ? (
    <div className="container-xl">
      {header && <div className="mb-8">{header}</div>}
      <div className="flex flex-col gap-6">{carouselItems}</div>
    </div>
  ) : (
    <Carousel
      arrows
      className={clsx(withCollateral ? styles.withCollateralCarousel : '', undefined)}
      equalHeights
      header={header}
      pagination
      spaceBetween={12}
    >
      {carouselItems}
    </Carousel>
  );
};

export default MembershipPlanCarousel;
