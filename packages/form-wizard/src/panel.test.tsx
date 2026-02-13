import { render } from '@testing-library/react';
import React from 'react';
import Panel from './panel';
jest.mock('next/dynamic', () => ({
  __esModule: true,
  default: (fn, options) => {
    fn();
    return function Dynamic() {
      return <div id="placeholder">{options?.loading && options?.loading()}</div>;
    };
  },
}));
jest.mock('./panel/multiple-choice-panel', () => 'vt-panel-multiple-choice');
jest.mock('./panel/form-input-panel', () => 'vt-panel-form-input');

const defaults: React.ComponentProps<typeof Panel> = {
  _modelApiKey: 'panel_content',
  currentStepIndex: 0,
  formData: {},
  headline: 'Welcome!',
  maxSteps: 10,
  onBack: jest.fn(),
  onInput: jest.fn(),
  onNext: jest.fn(),
  validationErrors: {},
};

describe('Panel', () => {
  it('renders known panels in a component group', async () => {
    for (const panel of ['panel_multiple_choice', 'panel_form_input']) {
      const { container } = render(<Panel {...defaults} _modelApiKey={panel as any} />);
      expect(container).toMatchSnapshot(panel);
      expect(container.querySelector(`vt-${panel.replace(/_/g, '-')}`)).toBeDefined();
      expect(container.querySelector('.bg-background')).toBeDefined();
    }
  });

  it('returns null for unfound components', async () => {
    const { container } = render(<Panel {...defaults} _modelApiKey={'panel_unknown' as any} />);
    expect(container.firstElementChild).toBeNull();
  });

  it('renders the loading state correctly', async () => {
    const { container, findByTestId } = render(
      <Panel
        {...{ ...defaults, currentStepIndex: 2, maxSteps: 5, showProgressBar: true }}
        _modelApiKey={'panel_multiple_choice'}
      />
    );

    expect(container.querySelector('#placeholder')).toBeTruthy();
    expect(findByTestId('placeholder-progress-bar')).toBeTruthy();
  });
});
