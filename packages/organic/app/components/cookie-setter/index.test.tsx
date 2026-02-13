import { render } from '@testing-library/react';
import CookieSetter from './index';

describe('CookieSetter', () => {
  const originalDocumentCookie = document.cookie;

  beforeEach(() => {
    document.cookie = originalDocumentCookie + ';expires=Thu, 01 Jan 1970 00:00:01 GMT;';
  });

  it('does not set a cookie if cookieName or cookieValue is not provided', () => {
    const { rerender } = render(<CookieSetter cookieName="" cookieValue="value" />);
    expect(document.cookie).toBe('');
    rerender(<CookieSetter cookieName="name" cookieValue="" />);
    expect(document.cookie).toBe('');
  });

  it('sets a cookie correctly with default expiresDays', () => {
    render(<CookieSetter cookieName="testName" cookieValue="testValue" />);
    expect(document.cookie).toContain('testName=testValue');
  });

  afterEach(() => {
    document.cookie = originalDocumentCookie;
  });
});
