import router from '.';

describe('router', () => {
  it('returns empty object for unknown routes', () => {
    const request = {
      nextUrl: new URL('https://example.com/unknown'),
    };

    expect(router(request as any)).toEqual({});
  });

  it('returns x-nme-route headers for known routes', () => {
    const request = {
      nextUrl: new URL('https://example.com/membership/signup'),
    };

    expect(router(request as any)).toEqual(
      expect.objectContaining({
        'x-nme-route': 'membershipPages',
        'x-nme-route-slug': 'membership/signup', // extracted from regex group
      })
    );
  });

  it('returns x-nsp-slug header for known routes with nsp slugs', () => {
    const request = {
      nextUrl: new URL('https://example.com/calculus-tutors'),
    };

    expect(router(request as any)).toEqual(
      expect.objectContaining({
        'x-nsp-slug': 'nme_page/:subject-tutors',
      })
    );
  });

  it('returns x-middleware-rewrite header for known routes with rewrites', () => {
    const request = {
      nextUrl: new URL('https://example.com/calculus-tutors'),
    };

    expect(router(request as any)).toEqual(
      expect.objectContaining({
        'x-middleware-rewrite': 'https://example.com/gallery-pages/subject-tutors/calculus',
      })
    );
  });
});
