import { style } from '@vanilla-extract/css';

const leadFormHeadsImageCentered = style({
  bottom: 0,
  left: '50%',
  maxWidth: '625px',
  position: 'absolute',
  transform: 'translate(-50%)',
  transitionDelay: '0s',
  transitionDuration: '0.3s',
  transitionProperty: 'transform, opacity, -webkit-transform, -moz-transform',
  transitionTimingFunction: 'ease',
  width: '100%',
  zIndex: '-1',
});

const leadFormHeadsImageRight = style([
  leadFormHeadsImageCentered,
  {
    left: '50%',
    opacity: '0.4',
    transform: 'translate(10%)',
  },
]);

export { leadFormHeadsImageCentered, leadFormHeadsImageRight };
