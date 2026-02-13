import { fireEvent, getAllByLabelText, getByText, render, waitFor } from '@testing-library/react';
import MultipleChoicePanel, { convertChoices } from './multiple-choice-panel';

jest.mock('@nrdy-marketing-engine/use-media-query', () => ({
  useMediaQuery: jest.fn().mockReturnValue([true, jest.fn()]),
}));

const choices = {
  me: 'I do',
  you: 'You do',
  kid: 'Kid does',
};

const defaults: React.ComponentProps<typeof MultipleChoicePanel> = {
  _modelApiKey: 'panel_multiple_choice',
  backButton: [] as any,
  continueButton: {},
  choices,
  name: 'who_needs_help',
  checkboxes: false,
  headline: 'Who needs help?',
  content: 'Tell us',
  explainer: '',
  informationalContent: null,
  stepName: 'who_needs_help',
  onInput: jest.fn(),
  onBack: jest.fn(),
  onNext: jest.fn(),
  formData: {},
  validationErrors: {},
};

jest.useFakeTimers();

describe('MultipleChoicePanel', () => {
  describe('with checkboxes', () => {
    it('renders checkmark options', async () => {
      const { container } = render(<MultipleChoicePanel {...defaults} checkboxes />);
      expect(container).toMatchSnapshot();
    });

    it('clicking item adds and removes from array', async () => {
      let { container } = render(<MultipleChoicePanel {...defaults} checkboxes />);
      expect(container.querySelector('.checkmark')).toBeFalsy(); // shows no checkmark

      // clicking 'I do' sends input event
      fireEvent.click(getByText(container, 'I do'));
      expect(defaults.onInput).toHaveBeenCalledWith({ who_needs_help: ['me'] });

      // render with new array input
      container = render(
        <MultipleChoicePanel {...defaults} checkboxes formData={{ who_needs_help: ['me'] }} />
      ).container;
      expect(container.querySelector('.checkmark')).toBeTruthy(); // shows checkmark

      // clicking 'You do' adds item to input array
      fireEvent.click(getByText(container, 'You do'));
      expect(defaults.onInput).toHaveBeenCalledWith({ who_needs_help: ['me', 'you'] });

      // re-clicking 'I do' removes item from input array
      container = render(
        <MultipleChoicePanel {...defaults} checkboxes formData={{ who_needs_help: ['me'] }} />
      ).container;
      fireEvent.click(getByText(container, 'I do'));
      expect(defaults.onInput).toHaveBeenCalledWith({ who_needs_help: [] });
    });

    it('renders continue button whether we asked or not', async () => {
      let { container } = render(
        <MultipleChoicePanel {...defaults} checkboxes continueButton={undefined} />
      );
      expect(getByText(container, 'Continue')).toBeTruthy();
    });

    it('can press Enter to proceed', async () => {
      const { container } = render(<MultipleChoicePanel {...defaults} checkboxes />);
      fireEvent.keyDown(getByText(container, 'I do'), { key: 'Enter' });
      expect(defaults.onNext).toHaveBeenCalledTimes(1);
    });
  });

  describe('without checkboxes', () => {
    it('renders single choice options', async () => {
      const { container } = render(<MultipleChoicePanel {...defaults} />);
      expect(container).toMatchSnapshot();
    });

    it('clicking item sets new value', async () => {
      let { container } = render(<MultipleChoicePanel {...defaults} />);

      // clicking 'I do' sets new value
      fireEvent.click(getByText(container, 'I do'));
      expect(defaults.onInput).toHaveBeenCalledWith({ who_needs_help: 'me' });
      await waitFor(() => expect(defaults.onNext).toHaveBeenCalled());

      // clicking 'You do' changes value
      container = render(
        <MultipleChoicePanel {...defaults} formData={{ who_needs_help: 'me' }} />
      ).container;
      expect(container.querySelector('.checkmark')).toBeFalsy(); // shows no checkmark
      fireEvent.click(getByText(container, 'You do'));
      expect(defaults.onInput).toHaveBeenCalledWith({ who_needs_help: 'you' });
      await waitFor(() => expect(defaults.onNext).toHaveBeenCalledTimes(2));
    });
  });

  it('accepts choices as an array of strings', async () => {
    const { container } = render(
      <MultipleChoicePanel {...defaults} choices={['one', 'two', 'three']} />
    );
    fireEvent.click(getByText(container, 'one'));
    expect(defaults.onInput).toHaveBeenCalledWith({ who_needs_help: 'one' });
    await waitFor(() => expect(defaults.onNext).toHaveBeenCalled());
  });

  it('accepts choices as an object', async () => {
    const { container } = render(
      <MultipleChoicePanel {...defaults} choices={{ '1': 'one', '2': 'two', '3': 'three' }} />
    );
    fireEvent.click(getByText(container, 'one'));
    expect(defaults.onInput).toHaveBeenCalledWith({ who_needs_help: '1' });
    await waitFor(() => expect(defaults.onNext).toHaveBeenCalled());
  });

  it('accepts choices as an ordered array of {value, text}', async () => {
    const { container } = render(
      <MultipleChoicePanel
        {...defaults}
        choices={[
          { value: '1', text: 'one' },
          { value: '2', text: 'two' },
          { value: '3', text: 'three' },
        ]}
      />
    );
    fireEvent.click(getByText(container, 'one'));
    expect(defaults.onInput).toHaveBeenCalledWith({ who_needs_help: '1' });
    await waitFor(() => expect(defaults.onNext).toHaveBeenCalled());
  });

  it('renders panel without back button', async () => {
    const { queryByText } = render(<MultipleChoicePanel {...defaults} />);
    expect(queryByText('Back')).not.toBeInTheDocument();
  });

  it('renders panel with back button', async () => {
    const { queryByText } = render(
      <MultipleChoicePanel
        {...defaults}
        backButton={
          {
            text: 'Back',
            variant: 'link',
            trigger: 'back',
          } as any
        }
      />
    );
    expect(queryByText('Back')).toBeInTheDocument();
  });

  it('renders checkbox icon when an option is selected', async () => {
    let { container } = render(
      <MultipleChoicePanel
        {...defaults}
        choices={[
          { value: 'I do', text: 'I do' },
          { value: 'My kid', text: 'My kid' },
        ]}
        formData={{ who_needs_help: 'I do' }}
        name="who_needs_help"
      />
    );

    fireEvent.click(getByText(container, 'I do'));
    expect(defaults.onInput).toHaveBeenCalledWith({ who_needs_help: 'I do' });
    await waitFor(() => expect(defaults.onNext).toHaveBeenCalled());

    const checkCircleIcons = getAllByLabelText(container, 'Check Circle Icon');
    expect(checkCircleIcons).not.toHaveLength(0);
  });

  it('converts choices for array of strings', async () => {
    const choices = ['I do', 'My child', 'Someone else'];

    expect(convertChoices(choices)).toEqual([
      { text: 'I do', value: 'I do' },
      { text: 'My child', value: 'My child' },
      { text: 'Someone else', value: 'Someone else' },
    ]);
  });

  it('converts choices for array of string objects', async () => {
    const choices = {
      me: 'I do',
      kid: 'My child',
      other: 'Someone else',
    };

    expect(convertChoices(choices)).toEqual([
      { text: 'I do', value: 'me' },
      { text: 'My child', value: 'kid' },
      { text: 'Someone else', value: 'other' },
    ]);
  });

  it('converts choices for array of text/value pairs', async () => {
    const choices = [
      { text: 'I do', value: 'me' },
      { text: 'My child', value: 'my kid' },
      { text: 'Someone else', value: 'other person' },
    ];

    expect(convertChoices(choices)).toEqual([
      { text: 'I do', value: 'me' },
      { text: 'My child', value: 'my kid' },
      { text: 'Someone else', value: 'other person' },
    ]);
  });

  it('converts choices for array of key/value pairs', async () => {
    const choices = [
      { key: 'I do', value: 'me' },
      { key: 'My child', value: 'kid' },
      { key: 'Someone else', value: 'other' },
    ];

    expect(convertChoices(choices)).toEqual([
      { text: 'I do', value: 'me' },
      { text: 'My child', value: 'kid' },
      { text: 'Someone else', value: 'other' },
    ]);
  });
});
