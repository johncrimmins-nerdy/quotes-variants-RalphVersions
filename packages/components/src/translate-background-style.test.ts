import '@testing-library/jest-dom';
import translateBackgroundStyle from './translate-background-style';

describe('translateBackgroundStyle', () => {
  it('returns expected value for each background style', () => {
    expect(translateBackgroundStyle('alternate')).toEqual('bg-gray-100');

    // returns an empty string for undefined styles
    expect(translateBackgroundStyle('dark')).toEqual('');
    expect(translateBackgroundStyle('highlight')).toEqual('');
    expect(translateBackgroundStyle('foo')).toEqual('');
  });
});
