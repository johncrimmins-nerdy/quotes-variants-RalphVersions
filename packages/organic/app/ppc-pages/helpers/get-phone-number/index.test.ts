import NspDataWrapper from '@nrdy-marketing-engine/nsp/src/nsp-data-wrapper';
import { LocaleDirectoryResult } from '@nrdy-marketing-engine/organic/app/types/locale-directory-result';
import { cookies, headers } from 'next/headers';
import getPhoneNumber from './index';

jest.mock('next/headers', () => ({
  cookies: jest.fn(),
  headers: jest.fn(() => new Headers()),
}));

const mockCookies = (value = '') =>
  (cookies as jest.Mock).mockImplementation(() => ({
    get: jest.fn().mockImplementation((key) => {
      if (key === 'sticky_phone_number_') {
        return { value };
      }
    }),
  }));

const mockHeaders = (value) =>
  (headers as jest.Mock).mockImplementation(() => ({
    get: jest.fn().mockImplementation((key) => {
      if (key === 'x-nme-route-folder') {
        return value;
      }
    }),
  }));

describe('getPhoneNumber', () => {
  beforeEach(() => {
    (cookies as jest.Mock).mockReset();
  });

  it('returns datoPhoneNumber when available', () => {
    const mockNspData = { page: { phoneNumber: '1234567890' } } as NspDataWrapper;
    const mockLocaleData = {
      phone_number: '',
      ppc_phone_number: '',
    } as LocaleDirectoryResult;
    mockCookies();

    const result = getPhoneNumber({ localeData: mockLocaleData, nspData: mockNspData });
    expect(result).toBe('1234567890');
  });

  it('returns localePpcPhoneNumber when available', () => {
    const mockNspData = { page: { phoneNumber: '' } } as NspDataWrapper;
    const mockLocaleData = {
      phone_number: '',
      ppc_phone_number: '1234567890',
    } as LocaleDirectoryResult;
    mockCookies();

    const result = getPhoneNumber({ localeData: mockLocaleData, nspData: mockNspData });
    expect(result).toBe('1234567890');
  });

  it('returns stickyPhoneNumber when available', () => {
    const mockNspData = { page: { phoneNumber: '' } } as NspDataWrapper;
    const mockLocaleData = {
      phone_number: '',
      ppc_phone_number: '',
    } as LocaleDirectoryResult;
    mockCookies('1234567890');

    const result = getPhoneNumber({ localeData: mockLocaleData, nspData: mockNspData });
    expect(result).toBe('1234567890');
  });

  it('returns localePhoneNumber when available', () => {
    const mockNspData = { page: { phoneNumber: '' } } as NspDataWrapper;
    const mockLocaleData = {
      phone_number: '1234567890',
      ppc_phone_number: '',
    } as LocaleDirectoryResult;
    mockCookies();

    const result = getPhoneNumber({ localeData: mockLocaleData, nspData: mockNspData });
    expect(result).toBe('1234567890');
  });

  it('returns defaultPhoneNumbers for a specific folder when available', () => {
    const mockNspData = { page: { phoneNumber: '' } } as NspDataWrapper;
    const mockLocaleData = {
      phone_number: '',
      ppc_phone_number: '',
    } as LocaleDirectoryResult;
    mockCookies();
    mockHeaders('en-ca');

    const result = getPhoneNumber({ localeData: mockLocaleData, nspData: mockNspData });
    expect(result).toBe('16479522150');
  });

  it('returns defaultPhoneNumbers for the default "en" folder when available', () => {
    const mockNspData = { page: { phoneNumber: '' } } as NspDataWrapper;
    const mockLocaleData = {
      phone_number: '',
      ppc_phone_number: '',
    } as LocaleDirectoryResult;
    mockCookies();
    mockHeaders('en-whatever');

    const result = getPhoneNumber({ localeData: mockLocaleData, nspData: mockNspData });
    expect(result).toBe('8888880446');
  });
});
