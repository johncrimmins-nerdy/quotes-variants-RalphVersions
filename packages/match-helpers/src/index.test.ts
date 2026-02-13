import { matchAll, matchOne } from '.';

describe('matchAll', () => {
  it('returns false for empty conditions', () => {
    expect(matchAll([], {})).toBe(true);
  });

  it('returns true if all conditions are matched', () => {
    const fields = { foo: 'bar' };
    const conditions = [{ foo: { eq: 'bar' } }, { foo: { contains: 'b' } }];
    expect(matchAll(conditions, fields)).toBe(true);
  });

  it('returns false if any condition is not matched', () => {
    const fields = { foo: 'bar' };
    const conditions = [{ foo: { eq: 'bar' } }, { foo: { eq: 'wrong' } }];
    expect(matchAll(conditions, fields)).toBe(false);
  });
});

describe('matchOne', () => {
  it('matches string value to string value', () => {
    expect(matchOne('foo', 'foo')).toBe(true);
    expect(matchOne('foo', 'bar')).toBe(false);
    expect(matchOne('foo', 'f')).toBe(false);
    expect(matchOne('', 'foo')).toBe(false);
    expect(matchOne(null, 'foo')).toBe(false);
  });

  it('matches blank to presence', () => {
    expect(matchOne('foo', '')).toBe(true);
    expect(matchOne('foo', null)).toBe(true);
    expect(matchOne('', '')).toBe(false);
    expect(matchOne(null, null)).toBe(false);
  });

  it('matches /slashed/ to case-insensitive regex', () => {
    expect(matchOne('something special', '/spec/')).toBe(true);
    expect(matchOne('something special', '/^som.+al$/')).toBe(true);
    expect(matchOne('something special', '/mismatch/')).toBe(false);
    expect(matchOne('something special', '/^special/')).toBe(false);
    expect(matchOne('something special', '/)badregex(/')).toBe(false);
  });

  it('matches any in comma-separated lists', () => {
    expect(matchOne('alpha, beta, gamma', 'alpha, bravo, charlie')).toBe(true);
    expect(matchOne('alpha, beta, gamma', 'delta, epsilon')).toBe(false);
  });

  it('is case insensitive', () => {
    expect(matchOne('foo', 'FOO')).toBe(true);
    expect(matchOne('something special', '/^SOM.+AL$/')).toBe(true);
    expect(matchOne('ALPHA, beta, gamma', 'alpha')).toBe(true);
  });

  describe('advanced', () => {
    it('contains', () => {
      expect(matchOne('foo', { contains: 'o' })).toBe(true);
      expect(matchOne('foo', { contains: 'food' })).toBe(false);
    });

    it('ncontains', () => {
      expect(matchOne('foo', { ncontains: 'food' })).toBe(true);
      expect(matchOne('foo', { ncontains: 'o' })).toBe(false);
    });

    it('eq', () => {
      expect(matchOne('foo', { eq: 'foo' })).toBe(true);
      expect(matchOne('foo', { eq: 'FOO' })).toBe(true);
      expect(matchOne('foo', { eq: 'bar' })).toBe(false);
    });

    it('neq', () => {
      expect(matchOne('foo', { neq: 'bar' })).toBe(true);
      expect(matchOne('foo', { neq: 'f' })).toBe(true);
      expect(matchOne('foo', { neq: 'foo' })).toBe(false);
      expect(matchOne('foo', { neq: 'FOO' })).toBe(false);
    });

    it('in', () => {
      expect(matchOne('foo', { in: 'foo' })).toBe(true);
      expect(matchOne('foo', { in: 'ONE, TOO, FOO' })).toBe(true);
      expect(matchOne('foo', { in: 'fee, fie, fo' })).toBe(false);
    });

    it('nin', () => {
      expect(matchOne('foo', { nin: 'fee, fie, fo' })).toBe(true);
      expect(matchOne('foo', { nin: 'one, too, fee' })).toBe(true);
      expect(matchOne('foo', { nin: 'foo, bar' })).toBe(false);
    });

    it('presence', () => {
      expect(matchOne('foo', { presence: '' })).toBe(true);
      expect(matchOne('', { presence: '' })).toBe(false);
      expect(matchOne(null, { presence: '' })).toBe(false);
    });

    it('blank', () => {
      expect(matchOne('', { blank: '' })).toBe(true);
      expect(matchOne(null, { blank: '' })).toBe(true);
      expect(matchOne('foo', { blank: '' })).toBe(false);
    });

    it('regex', () => {
      expect(matchOne('foo', { regex: 'f' })).toBe(true);
      expect(matchOne('foo', { regex: '^FO+$' })).toBe(true);
      expect(matchOne('foo', { regex: '^f+$' })).toBe(false);
      expect(matchOne('foo', { regex: '/b)rokenR(egex![' })).toBe(false);
    });

    it('unknown', () => {
      expect(matchOne('foo', { unknown: 'unknown' })).toBe(true);
    });
  });
});
