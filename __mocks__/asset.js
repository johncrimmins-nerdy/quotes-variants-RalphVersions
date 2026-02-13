// mock StaticImageData which usually is given by `import asset from './asset.png'`
module.exports = {
  src: '/asset.png',
  height: 24,
  width: 24,
  blurDataURL: 'data:image/png;base64,imagedata',
};
