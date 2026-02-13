type SegmentTrackData = {
  element_id?: string;
  element_text?: string;
  element_type?: string;
  page_path?: string;
};

enum TrackingPlanEventName {
  ELEMENT_CLICKED = 'Element Clicked',
}

const segmentTrack = (eventName: TrackingPlanEventName, data: SegmentTrackData) => {
  if (!(window as any).analytics) {
    return;
  }

  window['analytics'].track(eventName, data);
};

export const segmentPageView = () => {
  if (!(window as any).analytics) {
    return;
  }

  window['analytics'].page({
    user_agent: navigator.userAgent,
  });
};

export const segmentTrackClick = (data: SegmentTrackData) => {
  segmentTrack(TrackingPlanEventName.ELEMENT_CLICKED, data);
};
