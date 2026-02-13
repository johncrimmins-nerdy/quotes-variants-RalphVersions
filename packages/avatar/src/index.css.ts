import { style } from '@vanilla-extract/css';

const avatar = style({
  alignItems: 'center',
  backgroundColor: '#bdbdbd',
  borderRadius: '50%',
  color: 'white',
  display: 'inline-flex',
  justifyContent: 'center',
  overflow: 'hidden',
  position: 'relative',
  verticalAlign: 'middle',
});

const avatarErrored = style({
  backgroundColor: 'white',
  borderRadius: '50%',
  padding: '0.5rem',
  overflow: 'hidden',
});

const avatarImg = style({
  height: '100%',
  objectFit: 'cover',
  textAlign: 'center',
  width: '100%',
});

export { avatar, avatarErrored, avatarImg };
