import * as config from './tailwind.config';

it('is a tailwind config', () => {
  expect(config.content).toBeTruthy();
  expect(config.theme).toBeTruthy();
  expect(config.theme.fontFamily).toBeTruthy();
  expect(config.theme.extend.colors).toBeTruthy();
  expect(config.theme.extend.rotate).toBeTruthy();
  expect(config.theme.extend.spacing).toBeTruthy();
  expect(config.theme.extend.typography).toBeTruthy();
  expect(config.theme.screens).toBeTruthy();
});
