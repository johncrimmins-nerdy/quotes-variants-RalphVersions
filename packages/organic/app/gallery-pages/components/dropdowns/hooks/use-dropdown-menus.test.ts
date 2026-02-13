import { renderHook } from '@testing-library/react';
import { usePathname } from 'next/navigation';
import useDropdownMenus from './use-dropdown-menus';

jest.mock('next/navigation', () => ({
  usePathname: jest.fn(),
}));
const mockUsePathname = usePathname as jest.MockedFunction<typeof usePathname>;

describe('useDropdownMenus', () => {
  it('returns an array of MenuSection objects with the expected shape and types', () => {
    const mockFilter = jest.fn().mockReturnValue(true);
    const { result } = renderHook(() =>
      useDropdownMenus({ navActionItemFilter: mockFilter, subject: 'math' })
    );

    expect(result.current.locationMenuItems).toBeDefined();
    expect(result.current.locationMenuItems).toMatchObject({
      items: expect.arrayContaining([expect.any(Object)]),
      title: expect.any(String),
    });
    expect(result.current.subjectMenuItems).toBeDefined();
    expect(result.current.subjectMenuItems).toMatchObject({
      items: expect.arrayContaining([expect.arrayContaining([expect.any(Object)])]),
      title: expect.any(String),
    });
  });

  it('returns the correct locationMenuItems when the locale is /ca', () => {
    mockUsePathname.mockReturnValue('/ca/calculus-tutors');
    const mockFilter = jest.fn().mockReturnValue(true);
    const { result } = renderHook(() =>
      useDropdownMenus({ navActionItemFilter: mockFilter, subject: 'calculus' })
    );

    expect(result.current.locationMenuItems.items).toHaveLength(14);
    expect(result.current.locationMenuItems.title).toEqual('Tutors By Location');
    expect(result.current.subjectMenuItems.items).toHaveLength(5);
    expect(result.current.subjectMenuItems.title).toEqual('Tutors By Subject');
  });

  it('returns the correct locationMenuItems when the locale is /gb', () => {
    mockUsePathname.mockReturnValue('/gb/calculus-tutors');
    const mockFilter = jest.fn().mockReturnValue(true);
    const { result } = renderHook(() =>
      useDropdownMenus({ navActionItemFilter: mockFilter, subject: 'calculus' })
    );

    expect(result.current.locationMenuItems.items).toHaveLength(14);
    expect(result.current.locationMenuItems.title).toEqual('Tutors By Location');
    expect(result.current.subjectMenuItems.items).toHaveLength(6);
    expect(result.current.subjectMenuItems.title).toEqual('Tutors By Subject');
  });
});
