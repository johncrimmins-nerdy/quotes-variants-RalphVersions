// test formatDate
import formatDate from './format-date';

describe('formatDate', () => {
  it('shortday shortmonth day', () => {
    const date = new Date('2022-04-04T12:45:00.000Z');
    const dateFormat = 'Wed Sep 4';

    expect(formatDate({ date, dateFormat })).toEqual('Mon Apr 4');
  });

  it('longday, longmonth day, year', () => {
    const date = new Date('2022-04-04T12:45:00.000Z');
    const dateFormat = 'Monday, September 4, 2019';

    expect(formatDate({ date, dateFormat })).toEqual('Monday, April 4, 2022');
  });
});
