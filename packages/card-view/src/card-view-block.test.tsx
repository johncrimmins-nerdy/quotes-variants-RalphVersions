import { buildSimpleStructuredText } from '@nrdy-marketing-engine/structured-text';
import '@testing-library/jest-dom';
import { render } from '@testing-library/react';
import CardViewBlock from './card-view-block';

jest.mock('./components/card-view', () => 'vt-card-view');

describe('Card View Block', () => {
  it('wraps CardView', () => {
    const content = buildSimpleStructuredText('example');
    const { container } = render(
      <CardViewBlock
        columns={1}
        items={[
          { _modelApiKey: 'button_card', content },
          { _modelApiKey: 'button_card', content },
          { _modelApiKey: 'button_card', content },
          { _modelApiKey: 'button_card', content },
          { _modelApiKey: 'button_card', content },
          { _modelApiKey: 'button_card', content },
        ]}
        view="carousel"
      />
    );
    expect(container.querySelectorAll('vt-card-view').length).toEqual(1);
  });
});
