import { FormValidationErrors } from './form-validation-errors';
import { InputFieldData } from './input-field-data';
import { StepData } from './step-data';

/** The interface for the panel_form_input block that comes from NSP. */
export interface FormInputPanelData extends PanelData {
  _modelApiKey: 'panel_form_input';
  inputFields: InputFieldData[];
}

/** Represents the fields received for a Continue or Back button on a panel. */
interface PanelButton {
  text?: string;
}

/** The interface for the panel_multiple_choice block that comes from NSP. */
export interface MutipleChoicePanelData extends PanelData {
  _modelApiKey: 'panel_multiple_choice';
  checkboxes?: boolean;
  choices: { [value: string]: string } | string[] | { text: string; value: string }[];
  name: string;
  nmeCentered?: boolean;
}

/**
 * Provides props that are used by form step components to handle state and validation.
 */
export interface PanelStateProps {
  /** The full list of form data, which the components use to display their current value. */
  formData: {};
  /** Whether the current panel is in a loading state, e.g. waiting for validation. */
  loading?: boolean;
  /** A callback function when the user wants to go back to the previous step. */
  onBack: () => void;
  /**
   * A callback that receives an object containing all fields to update. For example, calling
   * `onInput({ foo: 'bar', foo2; 'bar2' })` will update the two given form fields.
   */
  onInput: (formData: { [key: string]: string | number | string[] | number[] | boolean }) => void;
  /** A callback function when the user wants to proceed to the next step. */
  onNext: () => void;
  /** The state of validation errors to display to the user. */
  validationErrors: FormValidationErrors;
}

/**
 * Extends the Step type for panel steps that all expect to support fields for visual UI.
 * Note that this interface describes the data that comes from NSP. To use it within a component
 * it's generally a good idea to extend it with PanelStateProps.
 */
export interface PanelData extends StepData {
  _modelApiKey:
    | 'panel_multiple_choice'
    | 'panel_form_input'
    | 'panel_content'
    | 'panel_interstitial';
  /** Optional back button to display at the bottom of the panel. */
  backButton?: PanelButton;
  /** Smaller content to go underneath the headline and above any controls. */
  content?: string;
  /** Optional continue button to display at the bottom of the panel. */
  continueButton?: PanelButton;
  /** Optional text under the controls, typically to explain why we are asking for this info. */
  explainer?: string;
  /** The headline/question text to go at the top of the panel. */
  headline: string;
  /** TODO: Not used yet. */
  informationalContent?: any;
}
