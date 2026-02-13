// unit test all of timezones

import { tzWithAtSymbol } from './timezones';

describe('tzWithAtSymbol', () => {
  beforeEach(() => {
    const DateTimeFormat = Intl.DateTimeFormat;
    jest
      .spyOn(global.Intl, 'DateTimeFormat')
      .mockImplementation(
        (locale, options) =>
          new DateTimeFormat(locale, { ...options, timeZone: 'America/New_York' })
      );
  });

  it('replaces / with @', () => {
    expect(tzWithAtSymbol()).toBe('America@New_York');
  });
});
