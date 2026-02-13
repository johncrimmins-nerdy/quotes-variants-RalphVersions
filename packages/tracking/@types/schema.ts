import type { LDEvaluationDetail } from 'launchdarkly-react-client-sdk';

type TrackingCustomEvents =
  | 'lead-form'
  | 'checkout'
  | 'loaded'
  | 'apiFetch'
  | 'freemium_forms'
  | 'validation_error'
  | 'dataLayer_error'
  | 'dataLayer_success'
  | 'seoLookupEvent'
  | 'evaluation'
  | 'experiment';
export type NRMetadata = Record<string, string | number>;

export type TrackEventNameType = keyof DocumentEventMap | TrackingCustomEvents;

export type TrackEventArgsType = {
  [key: string]: string | number | NRMetadata | LDEvaluationDetail;
  category?: string;
  flagEvaluationDetail?: LDEvaluationDetail;
  label?: string;
  newrelicMetadata?: NRMetadata;
  request_id?: string;
  target?: string;
  value?: string;
};
