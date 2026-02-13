import { buildSimpleStructuredText } from '@nrdy-marketing-engine/structured-text';
import '@testing-library/jest-dom';
import { render } from '@testing-library/react';
import CardViewContainer from './card-view-container';

jest.mock('./components/card-view', () => 'vt-card-view');

describe('Card View Container', () => {
  it('wraps CardView', () => {
    const content = buildSimpleStructuredText('Example');

    const { container } = render(
      <CardViewContainer
        items={[
          { _modelApiKey: 'button_card', content },
          { _modelApiKey: 'button_card', content },
          { _modelApiKey: 'button_card', content },
        ]}
      />
    );
    expect(container.querySelectorAll('vt-card-view').length).toEqual(1);
  });

  it('renders heading and footer', () => {
    const { container } = render(
      <CardViewContainer
        footer={buildSimpleStructuredText('Footer')}
        heading={buildSimpleStructuredText('Heading')}
        items={[]}
      />
    );
    expect(container).toContainHTML('Heading');
    expect(container).toContainHTML('Footer');
  });
});
