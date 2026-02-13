import { track } from './track';
const mockTrack = jest.fn();
jest.mock('@varsitytutors/event-tracker', () => ({
  ActionTracker: jest.fn(function () {
    return {
      track: (...args) => mockTrack(...args),
    };
  }),
}));
describe('track', () => {
  it('correctly tracks an event', async () => {
    await track('loaded', { target: 'page' });
    expect(mockTrack).toHaveBeenCalled();
  });

  describe('error handling', () => {
    it('segment error / main function error bubling', async () => {
      try {
        await track('loaded', { target: 'page' });
      } catch (err) {
        expect(err.message).toBe('Failed to track event loaded - Error: other error');
      }
    });
    it('action tracker error', async () => {
      mockTrack.mockRejectedValue(new Error('some error'));
      expect(track('loaded', { target: 'page' })).rejects.toThrow('some error');
    });
  });
});
