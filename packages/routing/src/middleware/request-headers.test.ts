import requestHeaders from './request-headers';

describe('requestHeaders', () => {
  it('returns expected headers', () => {
    const request = {
      nextUrl: new URL('https://example.com/foo?bar=baz'),
    };

    expect(requestHeaders(request as any)).toEqual({
      'x-nme-param-bar': 'baz',
      'x-nme-params': 'bar=baz',
      'x-nme-path': '/foo',
      'x-nme-url': 'https://example.com/foo?bar=baz',
    });
  });
});
