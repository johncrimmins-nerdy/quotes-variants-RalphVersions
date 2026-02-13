import { NSPLocales } from '@nrdy-marketing-engine/organic/app/helpers/i18n';
import { fireEvent, render } from '@testing-library/react';
import LocaleDropdown from './locale-dropdown';

import { usePathname } from 'next/navigation';

jest.mock('next/navigation', () => ({
  usePathname: jest.fn(),
}));

const mockUsePathname = usePathname as jest.MockedFunction<typeof usePathname>;

describe('LocaleDropdown', () => {
  it('renders the locale dropdown', () => {
    const localesList = ['en', 'en_CA', 'en_GB'] as NSPLocales[];
    const { container } = render(<LocaleDropdown localeList={localesList} />);
    expect(container.innerHTML).toContain('US-English');
    expect(container.innerHTML).toContain('Canada-English');
    expect(container.innerHTML).toContain('United Kingdom-English');
  });

  describe('redirects', () => {
    it('redirects from US locale to non US locale', () => {
      const localesList = ['en', 'en_CA', 'en_GB'] as NSPLocales[];
      mockUsePathname.mockReturnValue('/calculus-tutors');
      const location = new URL('http://www.example.com/calculus-tutors');
      delete window.location;
      window.location = location as any;
      window.location.replace = jest.fn();

      render(<LocaleDropdown localeList={localesList} />);

      const select = document.getElementById('locale-dropdown-select') as HTMLSelectElement;
      fireEvent.change(select, { target: { value: '/ca' } });
      expect(window.location.replace).toHaveBeenCalledWith('/ca/calculus-tutors');
      mockUsePathname.mockReset();
    });

    it('redirects to selected locale non US to non US locale', () => {
      const localesList = ['en', 'en_CA', 'en_GB'] as NSPLocales[];
      mockUsePathname.mockReturnValue('/ca/calculus-tutors');
      const location = new URL('http://www.example.com/ca/calculus-tutors');
      delete window.location;
      window.location = location as any;
      window.location.replace = jest.fn();

      render(<LocaleDropdown localeList={localesList} />);

      const select = document.getElementById('locale-dropdown-select') as HTMLSelectElement;
      fireEvent.change(select, { target: { value: '/gb' } });
      expect(window.location.replace).toHaveBeenCalledWith('/gb/calculus-tutors');
      mockUsePathname.mockReset();
    });

    it('redirects to selected locale /us', () => {
      mockUsePathname.mockReturnValue('/gb/calculus-tutors');
      const location = new URL('http://www.example.com/gb/calculus-tutors');
      delete window.location;
      window.location = location as any;
      window.location.replace = jest.fn();

      render(<LocaleDropdown />);

      const select = document.getElementById('locale-dropdown-select') as HTMLSelectElement;
      fireEvent.change(select, { target: { value: '/us' } });
      expect(window.location.replace).toHaveBeenCalledWith('/calculus-tutors');
      mockUsePathname.mockReset();
    });
  });
});
