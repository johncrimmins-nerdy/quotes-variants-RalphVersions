// mock event-tracker so that our tests do not accidentally try to call the eventing API
module.exports = {
  ActionTracker: function () {
    return {
      track: (_params) => Promise.resolve({}),
    };
  },
  SegmentTracker: function () {
    return {
      page: (_params) => Promise.resolve({}),
      track: (_params) => Promise.resolve({}),
    };
  },
};
