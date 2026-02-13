import { StepData } from '../@types/step-data';
import transformSteps from './transform-steps';

describe('transformSteps', () => {
  it('renames steps that are known copies of other steps', () => {
    const steps: StepData[] = [
      { _modelApiKey: 'panel' },
      { _modelApiKey: 'panel_email' },
      { _modelApiKey: 'panel_full_name' },
      { _modelApiKey: 'panel_phone_number' },
      { _modelApiKey: 'panel_form_input' },
      { _modelApiKey: 'panel_who_needs_help' },
      { _modelApiKey: 'panel_how_soon' },
      { _modelApiKey: 'panel_multiple_choice' },
      { _modelApiKey: 'action' },
      { _modelApiKey: 'action_go_to' },
      { _modelApiKey: 'action_submit_form' },
    ];

    const output = transformSteps(steps);

    expect(output).toEqual([
      { _modelApiKey: 'panel' },
      { _modelApiKey: 'panel_form_input' },
      { _modelApiKey: 'panel_form_input' },
      { _modelApiKey: 'panel_form_input' },
      { _modelApiKey: 'panel_form_input' },
      { _modelApiKey: 'panel_multiple_choice' },
      { _modelApiKey: 'panel_multiple_choice' },
      { _modelApiKey: 'panel_multiple_choice' },
      { _modelApiKey: 'action' },
      { _modelApiKey: 'action_go_to' },
      { _modelApiKey: 'action_submit_form' },
    ]);
  });
});
