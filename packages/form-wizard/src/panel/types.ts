export interface stringObjectChoice {
  [key: string]: string;
}
export interface TextValuePairChoice {
  text: string;
  value: string;
}
export interface keyValuePairChoice {
  key: string;
  value: string;
}

/** The list of choices to display. */
export declare type MultipleChoiceOptions =
  | stringObjectChoice
  | string[]
  | TextValuePairChoice[]
  | keyValuePairChoice[];

export interface MultipleChoiceOptionsProps {
  choices: MultipleChoiceOptions;
  /** The current value as tracked in the state of the main component. */
  inputValue: string | string[];
  /** The name of the option. */
  name?: string;
  /** Centers the panel contents when selected */
  nmeCentered?: boolean;
  /** A callback notifying the calling component of the item chosen by the user. */
  onChoose: (value: string) => void;
  /** A callback function when the user wants to proceed to the next step. */
  onNext?: () => void;
}
