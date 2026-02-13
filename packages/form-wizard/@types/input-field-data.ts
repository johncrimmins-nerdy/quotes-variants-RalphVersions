/** Describes an input field from NSP. */
export interface InputFieldData {
  /** Optional text under the control, typically to explain validation. */
  explainer?: string;
  /** The name of the form field to set from this input. */
  name?: string;
  /** Whether this input must be filled in or checked in order to proceed. */
  required?: boolean;
  /** The text label to render above the control. If blank, the component will try to infer it. */
  text?: string;
  /** The type of input field, used to specify which component to render (not `<input>` type). */
  type: string;
}

/** Provides props to form input components to handle state and validation. */
export interface InputStateProps {
  /** Set true to auto-focus on the given control. */
  autoFocus?: boolean;
  /** Whether the current panel is in a loading state, e.g. waiting for validation. */
  loading?: boolean;
  /** A callback to update the value of this control. */
  onInput: (value: string | number | boolean | {}) => void;
  /** A callback to specify that the user wishes to proceed (usually after pressing Enter). */
  onNext: () => void;
  /** Any validation messages to display. */
  validationErrors?: string[];
  /** The current value to display in the control. */
  value?: string | boolean;
}
