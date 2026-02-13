import tokens from '@blueshift-ui/tokens/dist/nova-aurora';
import { vars as containerVars } from '@nrdy-marketing-engine/theming/src/components/container/index.css';
import { createVar, globalStyle, style } from '@vanilla-extract/css';

/** Set this to the appropriate container gutter (or 0) when repositioning the carousel */
const carouselGutter = createVar();
/** Update this to change the width of the carousel container */
const carouselWidth = createVar();
/** Update this to change the width of each individual carousel item */
const carouselItemWidth = createVar();

const main = style({
  // negative margin + positive padding grant the card-view a 1rem extra vertical allowance before overflowing so that any box-shadow effect does not get clipped
  margin: '-1px 0',
  // so cards don't spill out or cause overflow to the containing element
  overflowX: 'hidden',
  padding: '1px 0',
});

const root = style({});

const header = style({
  alignItems: 'flex-end',
  display: 'flex',
  justifyContent: 'space-between',
  marginBottom: '1rem',
  marginLeft: carouselGutter,
  maxWidth: carouselWidth,
});

const carousel = style({
  marginLeft: `${carouselGutter} !important`,
  maxWidth: carouselWidth,
  overflow: 'visible !important',
});

const paginate = style({});
const equalHeights = style({});

globalStyle(':root', {
  vars: {
    [carouselGutter]: containerVars.gutters.xl,
    [carouselItemWidth]: 'auto', // by default carousel item widths are defined by their content, but we can override it if necessary
    [carouselWidth]: containerVars.widths.xl,
  },
});

globalStyle(`.swiper.${carousel}`, {
  vars: {
    '--swiper-theme-color': tokens.ref.palette.primary[0],
  },
});

globalStyle(`.swiper.${carousel} .swiper-wrapper`, {
  // this is a hack to make the carousel's hit area as wide as possible
  width: '10000px',
});

globalStyle(`.swiper.${carousel} .swiper-slide`, {
  display: 'flex',
  // default values which will be overridden by the carousel
  width: carouselItemWidth,
});

globalStyle(`.swiper.${equalHeights} .swiper-slide`, {
  alignItems: 'stretch',
  alignSelf: 'stretch',
  height: 'auto',
});

globalStyle(`.swiper.${paginate}`, {
  paddingBottom: '2rem',
});

globalStyle(`.swiper.${paginate} .swiper-pagination-bullets`, {
  bottom: 0,
});

export { carousel, equalHeights, header, main, paginate, root };

export const vars = {
  carouselGutter,
  carouselItemWidth,
  carouselWidth,
};
