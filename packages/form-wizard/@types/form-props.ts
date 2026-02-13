import { StepData } from './step-data';

export interface FormMetaData {
  /** The name of the form. */
  leadFormName: string;
}

export interface FormProps {
  /** Any initial form data to set. */
  initialData?: {};

  /** Whether to show the lead image or not. */
  showLeadImage?: boolean;

  /** The array of steps that describe the panels and actions of this form. */
  steps: StepData[];
}
