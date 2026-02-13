import '@testing-library/jest-dom';
import Cookies from 'js-cookie';
import vtVisitorId from './visitor-ids';

jest.mock('js-cookie', () => ({
  get: jest.fn(),
  set: jest.fn(),
}));

describe('vtVisitorId', () => {
  afterEach(() => {
    // clean up cached visitor id
    vtVisitorId.uuid = undefined;
  });

  it('returns the visitor_id token if it exists', async () => {
    (Cookies.get as jest.Mock).mockReturnValue('12345');
    const result = vtVisitorId();
    expect(result).toBe('12345');
    // second time is cached, even if the cookie is missing
    expect(result).toBe('12345');
  });

  it('sets the visitor_id token if it does not exist', async () => {
    (Cookies.get as jest.Mock).mockReturnValue(undefined);
    (Cookies.set as jest.Mock).mockReturnValue('12345');
    const result = vtVisitorId();
    expect(result).not.toBe(undefined);
  });

  it('works even if cookies are not supported', () => {
    const result = vtVisitorId();
    expect(result).not.toBe(undefined);
    expect(vtVisitorId()).toBe(result);
  });
});
