import { render } from '@testing-library/react';
import extractHomepageLocale from './helpers/extract-homepage-locale';
import mapLocaleLanguage from './helpers/map-locale-language';
import Page from './page';

const extractHomepageLocaleMock = extractHomepageLocale as jest.Mock;
const mapLocaleLanguageMock = mapLocaleLanguage as jest.Mock;

jest.mock('next/headers', () => ({
  headers: jest.fn(() => new Headers()),
}));
jest.mock('../nsp/page', () => 'vt-nsp-page');
jest.mock('./helpers/extract-homepage-locale');
jest.mock('./helpers/map-locale-language');

describe('<Page />', () => {
  it('renders', async () => {
    render(await Page());
    expect(extractHomepageLocaleMock).toHaveBeenCalled();
    expect(mapLocaleLanguageMock).toHaveBeenCalled();
    expect(document.querySelector('vt-nsp-page')).toBeInTheDocument();
  });
});
