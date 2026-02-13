import { render, screen } from '@testing-library/react';
import PpcLayout from '.';
import fetchPageData from '../../ppc-pages/helpers/fetch-page-data';

jest.mock('@nrdy-marketing-engine/navbar/src/call-now-navbar', () => 'vt-call-now-navbar');
jest.mock(
  '@nrdy-marketing-engine/layouts/src/header-height-observer',
  () => 'vt-header-height-observer'
);
jest.mock('../../ppc-pages/helpers/fetch-page-data');
jest.mock('../../ppc-pages/helpers/get-phone-number');

describe('PpcLayout', () => {
  it('should render', async () => {
    (fetchPageData as jest.Mock).mockResolvedValueOnce({
      localeData: {},
      ppcPageNmeData: {},
    });

    render(await PpcLayout({ children: 'children' }));

    expect(screen.getByText('children')).toBeInTheDocument();
    expect(document.querySelector('vt-call-now-navbar')).toBeInTheDocument();
    expect(document.querySelector('vt-header-height-observer')).toBeInTheDocument();
  });
});
