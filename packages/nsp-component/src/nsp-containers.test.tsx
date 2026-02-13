import { buildSimpleStructuredText } from '@nrdy-marketing-engine/structured-text';
import { render } from '@testing-library/react';
import { act } from 'react-dom/test-utils';
import NspContainers from './nsp-containers';

jest.mock('@nrdy-marketing-engine/use-media-query', () => ({
  useMediaQuery: jest.fn().mockReturnValue([true, jest.fn()]),
}));

describe('NspContainers', () => {
  it('renders container components', async () => {
    const items = [
      { _modelApiKey: 'card_view_container', theme: {}, items: [], mobileView: 'grid' },
      { _modelApiKey: 'text_container', theme: {}, content: buildSimpleStructuredText('Example') },
    ];

    const { container } = render(<NspContainers items={items} />);
    await act(() => expect(container.children.length).toEqual(2));
  });
});
