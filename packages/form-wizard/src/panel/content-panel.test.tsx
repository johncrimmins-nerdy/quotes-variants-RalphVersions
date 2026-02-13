import { getByText, render } from '@testing-library/react';
import ContentPanel from './content-panel';

describe('ContentPanel', () => {
  it('renders panel with content', async () => {
    const props: React.ComponentProps<typeof ContentPanel> = {
      onInput: jest.fn(),
      _modelApiKey: 'panel_content',
      headline: 'Well done!',
      content: 'You rendered a content panel.',
      informationalContent: null,
      stepName: 'inputs',
      continueButton: {},
      backButton: {},
      onNext: jest.fn(),
      onBack: jest.fn(),
      formData: {},
      validationErrors: {},
    };

    const { container } = render(<ContentPanel {...props} />);
    expect(container).toMatchSnapshot();

    expect(getByText(container, 'Well done!')).toBeTruthy();
    expect(getByText(container, 'You rendered a content panel.')).toBeTruthy();
  });
});
