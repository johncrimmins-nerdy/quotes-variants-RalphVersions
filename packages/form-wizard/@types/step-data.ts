import { Condition } from './action';

/**
 * A Step represents a single step within a form, which can be either a panel (visual step)
 * or an action (logical step such as submist, redirect, goto, etc).
 */
export interface StepData {
  /** The model key of this step as received from NSP. */
  _modelApiKey: string;
  /** A unique name assigned to this step to identify it by other steps like GOTO actions. */
  stepName?: string;
}

export interface AnyStep extends StepData {
  [key: string]: any;
  action?: string;
  backButton?: [] | {} | string;
  conditions?: Condition[] | {};
  continueButton?: [] | {} | string;
  inputFields?: { name?: string; required?: boolean; text?: string; type?: string }[];
  modelApiKey?: string;
  stepNameElse?: string;
  stepNameTo?: string;
}
