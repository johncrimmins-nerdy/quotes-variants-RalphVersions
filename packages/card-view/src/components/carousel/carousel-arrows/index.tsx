'use client';

import IconButton from '@blueshift-ui/core/dist/components/icon-button';
import { ChevronLeft, ChevronRight } from '@mui/icons-material';
import { styled } from '@mui/material';
import { ThemeProvider } from '@nrdy-marketing-engine/theming';
import clsx from 'clsx';
import { RefObject, forwardRef } from 'react';

export interface PriceCardArrowsCarouselProps {
  className?: string;
  hidden?: boolean;
}

const ArrowIconButton = styled(IconButton)(({ theme }) => ({
  '&:active': {
    boxShadow: '0 0.125rem 0 var(--text-color)',
    transform: 'translateY(0.125rem)',
  },
  '&:hover': {
    boxShadow: '0 0.25rem 0 var(--text-color)',
    transform: 'translateY(-0.25rem)',
  },
  borderStyle: 'solid',
  borderWidth: 1,
  color: theme.palette.primary.dark,
  transition:
    'background-color 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,box-shadow 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,border-color 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,color 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms',
}));

type RefHandler = {
  nextEl: RefObject<HTMLButtonElement>;
  prevEl: RefObject<HTMLButtonElement>;
};

const CarouselArrows = (
  { className, hidden }: PriceCardArrowsCarouselProps,
  ref: RefObject<RefHandler>
) => {
  return (
    <ThemeProvider>
      <div
        className={clsx(
          'flex justify-end gap-2 lg:gap-4 ml-auto pl-2',
          className,
          hidden && 'hidden'
        )}
      >
        <ArrowIconButton
          aria-label="move to left"
          className="border-primary"
          disabled={true}
          onClick={null}
          ref={ref.current.prevEl}
        >
          <ChevronLeft />
        </ArrowIconButton>
        <ArrowIconButton
          aria-label="move to right"
          className="border-primary"
          disabled={false}
          onClick={null}
          ref={ref.current.nextEl}
        >
          <ChevronRight />
        </ArrowIconButton>
      </div>
    </ThemeProvider>
  );
};

export default forwardRef(CarouselArrows);
