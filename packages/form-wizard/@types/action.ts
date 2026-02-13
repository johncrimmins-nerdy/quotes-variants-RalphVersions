import { StepData } from './step-data';

type Op = 'eq' | 'in' | 'neq' | 'contains' | 'nin' | 'presence' | 'blank' | 'regex';

/** Represents an NSP condition object such a `{ foo: { eq: 'bar' }}` */
export type Condition<T extends Op = Op> = Record<string, Partial<Record<T, string>>>;

export interface AddFormDataActionData extends ActionData {
  /** The data to set on the form. */
  options: Record<string, string>;
}

export interface RedirectActionData extends ActionData {
  _modelApiKey: 'action_redirect';
  /** In the case of a "custom" redirection, this provides the actual URL to redirect to. */
  href?: string;
  /** What kind of URL to redirect to. */
  url: 'thank_you' | 'tutor_thank_you' | 'tutor_thank_you_cad' | 'home' | 'custom';
}

export interface SubmitFormActionData extends ActionData {
  _modelApiKey: 'action_submit_form';
  /** The kind of submit action to take. This decides which API we call with form data. */
  action: 'new_contact';
  /** A descriptor of where the new user comes from, for sales tracking purposes. */
  userType?: string;
}

export interface GoToActionData extends ActionData {
  _modelApiKey: 'action_go_to';
  /**
   * The name of the step to jump to if the conditions are not satisfied. If unspecified, it will
   * proceed linearly to the next step in the form.
   */
  stepNameElse?: string;
  /** The name of the step to jump to if the conditions are satisfied. */
  stepNameTo: string;
}

export interface ActionData extends StepData {
  /** Conditions of the formFields that must be satisfied for this action to be performed. */
  conditions?: Condition[];
  stepNameElse?: string;
}
