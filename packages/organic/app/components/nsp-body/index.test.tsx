import NspDataWrapper from '@nrdy-marketing-engine/nsp/src/nsp-data-wrapper';
import { render } from '@testing-library/react';
import NspBody from '.';

jest.mock('@nrdy-marketing-engine/nsp/src/nsp-provider', () => 'vt-nsp-provider');
jest.mock('@nrdy-marketing-engine/nsp-component/src/nsp-containers', () => 'vt-nsp-containers');
jest.mock('@nrdy-marketing-engine/nsp/src/nsp-data-wrapper');

describe('NspBody', () => {
  it('renders NspProvider and NspContainers', () => {
    render(<NspBody nspData={{}} />);
    expect(NspDataWrapper).toHaveBeenCalledTimes(1);
    expect(document.querySelector('vt-nsp-provider')).toBeInTheDocument();
    expect(document.querySelector('vt-nsp-containers')).toBeInTheDocument();
  });
});
