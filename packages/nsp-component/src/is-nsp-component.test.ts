import isNspComponent from './is-nsp-component';

describe('isNspComponent', () => {
  it('returns true for NSP Components', () => {
    expect(isNspComponent({ _modelApiKey: 'text_container' })).toBe(true);
    expect(isNspComponent({ __typename: 'TextContainerRecord' })).toBe(true);
  });

  it('returns false for non-NSP Components', () => {
    expect(isNspComponent({ foo: 'bar' })).toBe(false);
  });
});
