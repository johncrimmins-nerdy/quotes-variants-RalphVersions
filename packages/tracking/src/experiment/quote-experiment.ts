import { track } from '../track';
import { setExperimentSession } from './utils';

const EXPERIMENT_NAME = 'ecomm806';

type TrackQuoteExperimentArgs = {
  deviceType?: string;
  label: string;
  leadUuid: string;
  quotePageType?: string;
};

const _trackQuoteExperiment = async ({
  label,
  leadUuid,
  deviceType = '',
}: TrackQuoteExperimentArgs) => {
  const quotePageType = 'nme';
  const dataAttributes = { leadUuid, quotePageType, deviceType };
  try {
    await track('experiment', {
      category: EXPERIMENT_NAME,
      label,
      value: JSON.stringify(dataAttributes),
      dataAttributes,
      newrelicMetadata: dataAttributes,
    });
  } catch (err) {
    console.error('[_trackQuoteExperiment] Error tracking experiment', err);
  }
};

const _getLeadFromUrl = () => {
  const urlParams =
    typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : null;

  if (!urlParams) return { leadUuid: null };

  return { leadUuid: urlParams.get('lead_id') };
};

const _getDeviceType = (): string => {
  if (typeof window === 'undefined') {
    return 'desktop';
  }

  const width = window.innerWidth;

  const deviceBreakpoints = [
    { type: 'desktop', minWidth: 1024 },
    { type: 'tablet', minWidth: 768 },
    { type: 'mobile', minWidth: 0 },
  ];

  return deviceBreakpoints.find((device) => width >= device.minWidth)?.type ?? 'desktop';
};

export const setQuoteExperimentSession = () => {
  const { leadUuid } = _getLeadFromUrl();
  setExperimentSession(EXPERIMENT_NAME, leadUuid, 'nme');
};

export const sendQuotePageViewEvent = async () => {
  const { leadUuid } = _getLeadFromUrl();
  const deviceType = _getDeviceType();

  await _trackQuoteExperiment({
    label: 'nme-quote-page-view',
    leadUuid,
    deviceType,
  });
};

export const sendQuoteCTAClickEvent = async () => {
  const { leadUuid } = _getLeadFromUrl();
  const deviceType = _getDeviceType();

  await _trackQuoteExperiment({
    label: 'nme-quote-cta-click',
    leadUuid,
    deviceType,
  });
};
