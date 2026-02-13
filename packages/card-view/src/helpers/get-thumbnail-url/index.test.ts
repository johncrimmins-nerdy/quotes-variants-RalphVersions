import VTWA_GROUPS from '../../constants/vtwa-groups';
import getThumbnailUrl from './index';

describe('getThumbnailUrl', () => {
  it('returns a url', () => {
    expect(() => {
      const result = getThumbnailUrl();

      // The URL constructor throws if the string is not a valid url
      new URL(result);
    }).not.toThrow();
  });

  it('pads variation number with a leading zero', () => {
    const result = getThumbnailUrl({ variation: 2 });

    expect(result).toContain('thumbnail-02.jpg');
  });

  it('resets the variation if greater than 20', () => {
    expect(getThumbnailUrl({ variation: 20 })).toContain('thumbnail-20.jpg');
    expect(getThumbnailUrl({ variation: 21 })).toContain('thumbnail-01.jpg');
  });

  it('uses the provided grade', () => {
    const spy = jest.spyOn(VTWA_GROUPS, 'get');

    getThumbnailUrl({ grade: 12 });

    expect(spy).toHaveBeenCalledTimes(1);
    expect(spy).toHaveBeenCalledWith(12);
  });
});
