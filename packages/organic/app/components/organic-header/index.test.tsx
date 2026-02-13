import { render } from '@testing-library/react';
import OrganicHeader from '.';

jest.mock('@nrdy-marketing-engine/navbar/src/navbar', () => 'vt-navbar');
jest.mock(
  '@nrdy-marketing-engine/layouts/src/header-height-observer',
  () => 'vt-header-height-observer'
);

jest.mock('next/headers', () => ({
  cookies: () => ({ get: () => '01234' }),
  headers: jest.fn(() => new Headers()),
}));

describe('OrganicHeader', () => {
  it('should render', async () => {
    render(await OrganicHeader());
    expect(document.querySelector('vt-navbar')).toBeInTheDocument();
    expect(document.querySelector('vt-header-height-observer')).toBeInTheDocument();
  });
});
