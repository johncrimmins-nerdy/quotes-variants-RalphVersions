import { RequestCookies } from 'next/dist/server/web/spec-extension/cookies';
import { NextResponse } from 'next/server';
import middleware from '.';

jest.mock('next/server', () => ({
  NextRequest: jest.fn(),
  NextResponse: {
    next: jest.fn(() => ({
      headers: {
        set: jest.fn(),
      },
    })),
    rewrite: jest.fn(() => ({
      headers: {
        set: jest.fn(),
      },
    })),
    redirect: jest.fn(() => ({
      headers: {
        set: jest.fn(),
      },
      cookies: {
        set: jest.fn(),
      },
    })),
  },
}));

describe('middleware', () => {
  describe('subject gallery', () => {
    it('adds x-nsp-slug header and rewrites', async () => {
      const request = {
        headers: new Headers(),
        nextUrl: new URL('https://example.com/calculus-tutors'),
      };

      await middleware(request as any);

      expect(NextResponse.rewrite).toHaveBeenCalledWith(
        'https://example.com/gallery-pages/subject-tutors/calculus',
        expect.objectContaining({
          headers: {
            'x-nsp-slug': 'nme_page/:subject-tutors',
          },
        })
      );
    });

    it('handles query strings', async () => {
      const request = {
        headers: new Headers(),
        nextUrl: new URL('https://example.com/calculus-tutors?foo=bar'),
      };

      await middleware(request as any);

      expect(NextResponse.rewrite).toHaveBeenCalledWith(
        'https://example.com/gallery-pages/subject-tutors/calculus?foo=bar',
        expect.objectContaining({
          headers: {
            'x-nsp-slug': 'nme_page/:subject-tutors',
          },
        })
      );
    });
  });

  describe('intl light gallery city and country', () => {
    it('adds x-nsp-slug header and rewrites', async () => {
      const request = {
        headers: new Headers(),
        nextUrl: new URL('https://example.com/abu_dhabi-united_arab_emirates/math-tutors'),
      };

      await middleware(request as any);

      expect(NextResponse.rewrite).toHaveBeenCalledWith(
        'https://example.com/gallery-pages/international-subject-tutors/abu_dhabi-united_arab_emirates/math',
        expect.objectContaining({
          headers: {
            'x-nsp-slug': 'nme_page/intl-light',
          },
        })
      );
    });

    it('handles query strings', async () => {
      const request = {
        headers: new Headers(),
        nextUrl: new URL('https://example.com/abu_dhabi-united_arab_emirates/math-tutors?foo=bar'),
      };
      await middleware(request as any);

      expect(NextResponse.rewrite).toHaveBeenCalledWith(
        'https://example.com/gallery-pages/international-subject-tutors/abu_dhabi-united_arab_emirates/math?foo=bar',
        expect.objectContaining({
          headers: {
            'x-nsp-slug': 'nme_page/intl-light',
          },
        })
      );
    });
  });

  describe('intl light gallery only country', () => {
    it('adds x-nsp-slug header and rewrites', async () => {
      const request = {
        headers: new Headers(),
        nextUrl: new URL('https://example.com/singapore/computer_science-tutors'),
      };

      await middleware(request as any);

      expect(NextResponse.rewrite).toHaveBeenCalledWith(
        'https://example.com/gallery-pages/international-subject-tutors/singapore/computer_science',
        expect.objectContaining({
          headers: {
            'x-nsp-slug': 'nme_page/intl-light',
          },
        })
      );
    });

    it('handles query strings', async () => {
      const request = {
        headers: new Headers(),
        nextUrl: new URL('https://example.com/singapore/computer_science-tutors?foo=bar'),
      };

      await middleware(request as any);

      expect(NextResponse.rewrite).toHaveBeenCalledWith(
        'https://example.com/gallery-pages/international-subject-tutors/singapore/computer_science?foo=bar',
        expect.objectContaining({
          headers: {
            'x-nsp-slug': 'nme_page/intl-light',
          },
        })
      );
    });
  });

  describe('logout', () => {
    it('should redirect /nme/logout url with redirect_to', async () => {
      const request = {
        headers: new Headers(),
        nextUrl: new URL('https://example.com/nme/logout?redirect_to=https://new.com'),
      };

      await middleware(request as any);

      expect(NextResponse.redirect).toHaveBeenCalledWith(new URL('https://new.com'));
    });
  });

  describe('other pages', () => {
    it('Does not cache quotes page', async () => {
      const headers = new Headers({
        cookie: 'vt_authentication_token=1234',
      });

      const request = {
        headers: headers,
        nextUrl: new URL('https://example.com/quotes'),
        cookies: new RequestCookies(headers),
      };

      await middleware(request as any);

      expect(NextResponse.next).toHaveBeenCalledWith(
        expect.objectContaining({
          headers: { 'Cache-Control': 'private, no-cache, no-store, max-age=0, must-revalidate' },
          request: expect.objectContaining({
            cookies: new RequestCookies(headers),
            headers: expect.any(Headers),
          }),
        })
      );
    });
    it('Adds x-nsp-slug header and doesnt cache membership or signup pages', async () => {
      const tests = await Promise.all(
        [
          'https://example.com/membership/checkout',
          'https://example.com/membership/signup',
          'https://example.com/membership/overview',
        ].map(async (url) => {
          const headers = new Headers({
            cookie: 'vt_authentication_token=1234',
          });

          const request = {
            headers: headers,
            nextUrl: new URL(url),
            cookies: new RequestCookies(headers),
          };

          await middleware(request as any);

          return expect(NextResponse.next).toHaveBeenCalledWith(
            expect.objectContaining({
              headers: {
                'Cache-Control': 'private, no-cache, no-store, max-age=0, must-revalidate',
                'x-nsp-slug': `nme_page/membership/${url.split('membership/')[1]}`,
              },
              request: expect.objectContaining({
                cookies: new RequestCookies(headers),
                headers: expect.any(Headers),
              }),
            })
          );
        })
      );
      expect(tests).toHaveLength(3);
    });
  });
});
