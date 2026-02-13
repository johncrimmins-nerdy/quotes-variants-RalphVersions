import {
  main as carouselMain,
  vars as carouselVars,
} from '@nrdy-marketing-engine/card-view/src/components/carousel/index.css';
import { vars as containerVars } from '@nrdy-marketing-engine/theming/src/components/container/index.css';
import { screens } from '@nrdy-marketing-engine/theming/src/screens';
import { createVar, globalStyle, style } from '@vanilla-extract/css';

const collateralWidth = createVar();
const { widths } = containerVars;
const carouselWidth = carouselVars.carouselWidth as string;
const carouselGutter = carouselVars.carouselGutter as string;

const withCollateralCarousel = style({
  vars: {
    [collateralWidth]: '344px',
  },

  '@media': {
    [`(min-width: ${screens.md})`]: {
      position: 'relative',
      zIndex: 10,

      vars: {
        // reduce carousel width to account for collateral
        [carouselWidth]: `calc(${widths.xl} - ${collateralWidth})`,
      },
    },
  },
});

globalStyle(`.${withCollateralCarousel} .${carouselMain}`, {
  /*
   * This is a CSS trick to create a fade-out effect on the edge of the carousel.
   * It uses carousel vars to calculate the correct position of the gradient
   * based on the container distance from the left side of the screen.
   *
   * We render an easing gradient with 5 steps to make a slightly more natural fade-out effect.
   * See https://larsenwork.com/easing-gradients/
   */

  '@media': {
    [`(min-width: ${screens.md})`]: {
      maskImage: `linear-gradient(to right, rgba(0,0,0,1) calc(${carouselGutter} + ${carouselWidth}),
          rgba(0,0,0,0.81) calc(${carouselGutter} + ${carouselWidth} + 8px),
          rgba(0,0,0,0.5) calc(${carouselGutter} + ${carouselWidth} + 16px),
          rgba(0,0,0,0.18) calc(${carouselGutter} + ${carouselWidth} + 24px),
          rgba(0,0,0,0) calc(${carouselGutter} + ${carouselWidth} + 32px))`,
    },
  },
});

export const vars = { collateralWidth };
export { withCollateralCarousel };
