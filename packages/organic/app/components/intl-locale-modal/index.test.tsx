import { apiFetch } from '@nrdy-marketing-engine/api-fetch';
import { SeoFooter } from '@nrdy-marketing-engine/footer';
import { NSPLocales } from '@nrdy-marketing-engine/organic/app/helpers/i18n';
import { act, render, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Cookies from 'js-cookie';

const oldLocation = window.location;
jest.mock('@nrdy-marketing-engine/api-fetch');

const mockApiFetch = apiFetch as jest.MockedFunction<typeof apiFetch>;
jest.mock('next/headers', () => ({ headers: jest.fn(() => new Headers()) }));

jest.mock('js-cookie', () => ({
  get: jest.fn(),
  set: jest.fn(),
}));

const mockCAHead =
  '<link rel="canonical" href="https://www.vtstaging.com/ca/calculus-tutors"><link rel="alternate" hreflang="en-CA" href="https://www.vtstaging.com/ca/calculus-tutors"><link rel="alternate" hreflang="en-GB" href="https://www.vtstaging.com/gb/calculus-tutors"><link rel="alternate" hreflang="x-default" href="https://www.vtstaging.com/calculus-tutors">';

const mockUSHead =
  '<link rel="canonical" href="https://www.vtstaging.com/nme/calculus-tutors"><link rel="alternate" hreflang="en-CA" href="https://www.vtstaging.com/nme/ca/calculus-tutors"><link rel="alternate" hreflang="en-GB" href="https://www.vtstaging.com/nme/gb/calculus-tutors"><link rel="alternate" hreflang="x-default" href="https://www.vtstaging.com/nme/calculus-tutors">';

describe('IntlLocaleModal', () => {
  describe('when the user is on a US page', () => {
    beforeEach(() => {
      mockApiFetch.mockResolvedValue({ country_code: 'US' });
    });

    afterEach(() => {
      (Cookies.get as jest.Mock).mockReset();
      window.location = oldLocation;
    });

    it('does not render when on same url locale as browser locale', async () => {
      document.head.innerHTML = mockUSHead;
      const location = new URL('http://www.example.com/nme/calculus-tutors');
      delete window.location;
      window.location = location as any;
      window.location.replace = jest.fn();
      const locales = ['en', 'en_CA', 'en_GB'] as NSPLocales[];

      await act(() => render(<SeoFooter locales={locales} />));
      expect(document.getElementsByClassName('MuiDialogContentText-root')).toHaveLength(0);
    });

    it('does render when locale cookie set', async () => {
      document.head.innerHTML = mockUSHead;
      const location = new URL('http://www.example.com/nme/ca/calculus-tutors');
      delete window.location;
      window.location = location as any;
      window.location.replace = jest.fn();
      const locales = ['en', 'en_CA', 'en_GB'] as NSPLocales[];

      await act(() => render(<SeoFooter locales={locales} />));

      expect(document.getElementsByClassName('MuiDialogContentText-root')).toHaveLength(1);
    });

    it('redirects when cookie is set and on different page than preferred', async () => {
      (Cookies.get as jest.Mock).mockReturnValue('en-CA');

      document.head.innerHTML = mockUSHead;
      const location = new URL('http://www.example.com/nme/gb/calculus-tutors');
      delete window.location;
      window.location = location as any;
      window.location.replace = jest.fn();
      const locales = ['en', 'en_CA', 'en_GB'] as NSPLocales[];

      await act(() => render(<SeoFooter locales={locales} />));

      expect(document.getElementsByClassName('MuiDialogContentText-root')).toHaveLength(0);
      expect(window.location.replace).toHaveBeenCalledWith(
        'http://www.example.com/nme/ca/calculus-tutors'
      );
    });

    it('redirects when cookie is set and redirecting to US locale page', async () => {
      (Cookies.get as jest.Mock).mockReturnValue('en-CA');

      document.head.innerHTML = mockUSHead;
      const location = new URL('http://www.example.com/nme/calculus-tutors');
      delete window.location;
      window.location = location as any;
      window.location.replace = jest.fn();
      const locales = ['en', 'en_CA', 'en_GB'] as NSPLocales[];

      await act(() => render(<SeoFooter locales={locales} />));

      expect(document.getElementsByClassName('MuiDialogContentText-root')).toHaveLength(0);
      expect(window.location.replace).toHaveBeenCalledWith(
        'http://www.example.com/nme/ca/calculus-tutors'
      );
    });
  });

  describe('various other behaviors', () => {
    beforeEach(() => {
      document.head.innerHTML = mockCAHead;
      const location = new URL('http://www.example.com/ca/calculus-tutors');
      delete window.location;
      window.location = location as any;
      window.location.replace = jest.fn();
    });

    afterEach(() => {
      (Cookies.get as jest.Mock).mockReset();
      mockApiFetch.mockReset();
      window.location = oldLocation;
    });

    it('renders when different url locale and fetch locale, but matching cookie locale', async () => {
      mockApiFetch.mockResolvedValue({ country_code: 'CA' });
      (Cookies.get as jest.Mock).mockReturnValue('x-default');
      const locales = ['en', 'en_CA', 'en_GB'] as NSPLocales[];
      await act(() => render(<SeoFooter locales={locales} />));
      expect(document.getElementsByClassName('MuiDialogContentText-root')).toHaveLength(1);
    });

    it('handles redirect when button clicked', async () => {
      mockApiFetch.mockResolvedValue({ country_code: 'US' });
      const locales = ['en', 'en_CA', 'en_GB'] as NSPLocales[];
      const { findByText } = await act(() => render(<SeoFooter locales={locales} />));
      expect(document.getElementsByClassName('MuiDialogContentText-root')).toHaveLength(1);

      const button = await findByText('English - United States');
      await act(() => userEvent.click(button));
      await waitFor(() =>
        expect(window.location.replace).toHaveBeenCalledWith(
          'https://www.vtstaging.com/calculus-tutors'
        )
      );
      expect(Cookies.set).toHaveBeenCalledWith('preferred_locale', 'x-default', {
        expires: expect.anything(),
      });
    });

    it('closes modal when top close button clicked', async () => {
      const locales = ['en', 'en_CA', 'en_GB'] as NSPLocales[];
      const { findByTestId } = await act(() => render(<SeoFooter locales={locales} />));
      expect(document.getElementsByClassName('MuiDialogContentText-root')).toHaveLength(1);

      const button = await findByTestId('CloseIcon');
      await act(() => userEvent.click(button));
      await waitFor(() =>
        expect(document.getElementsByClassName('MuiDialogContentText-root')).toHaveLength(0)
      );
      expect(Cookies.set).toHaveBeenCalledWith('preferred_locale', 'en-CA', {
        expires: expect.anything(),
      });
    });

    it('closes modal when bottom close button clicked', async () => {
      const locales = ['en', 'en_CA', 'en_GB'] as NSPLocales[];
      const { findByText } = await act(() => render(<SeoFooter locales={locales} />));

      expect(document.getElementsByClassName('MuiDialogContentText-root')).toHaveLength(1);

      const button = await findByText('No, stay here');

      await act(() => userEvent.click(button));

      await waitFor(() =>
        expect(document.getElementsByClassName('MuiDialogContentText-root')).toHaveLength(0)
      );

      expect(Cookies.set).toHaveBeenCalledWith('preferred_locale', 'en-CA', {
        expires: expect.anything(),
      });
    });
  });
});
