import { getExperimentSession, setExperimentSession } from './utils';

// Mock sessionStorage
const mockSessionStorage = {
  getItem: jest.fn(),
  setItem: jest.fn(),
  removeItem: jest.fn(),
  clear: jest.fn(),
  length: 0,
  key: jest.fn(),
};

// Store original window object
const originalWindow = global.window;

describe('Experiment Utils', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  afterEach(() => {
    // Restore original window
    global.window = originalWindow;
  });

  describe('setExperimentSession', () => {
    it('should set value in sessionStorage when window is defined', () => {
      // Mock window with sessionStorage
      Object.defineProperty(global, 'window', {
        value: {
          sessionStorage: mockSessionStorage,
        },
        writable: true,
      });

      const experimentName = 'test-experiment';
      const uniqueId = 'user-123';
      const value = 'variant-a';

      setExperimentSession(experimentName, uniqueId, value);

      expect(mockSessionStorage.setItem).toHaveBeenCalledWith(
        `exp-session-${experimentName}-${uniqueId}`,
        value
      );
    });

    it('should not throw error when window is undefined', () => {
      // Remove window object
      Object.defineProperty(global, 'window', {
        value: undefined,
        writable: true,
      });

      expect(() => {
        setExperimentSession('test-experiment', 'user-123', 'variant-a');
      }).not.toThrow();

      expect(mockSessionStorage.setItem).not.toHaveBeenCalled();
    });
  });

  describe('getExperimentSession', () => {
    it('should return value from sessionStorage when it exists', () => {
      const expectedValue = 'variant-a';
      mockSessionStorage.getItem.mockReturnValue(expectedValue);

      Object.defineProperty(global, 'window', {
        value: {
          sessionStorage: mockSessionStorage,
        },
        writable: true,
      });

      const experimentName = 'test-experiment';
      const uniqueId = 'user-123';

      const result = getExperimentSession(experimentName, uniqueId);

      expect(mockSessionStorage.getItem).toHaveBeenCalledWith(
        `exp-session-${experimentName}-${uniqueId}`
      );
      expect(result).toBe(expectedValue);
    });

    it('should return null when value does not exist in sessionStorage', () => {
      mockSessionStorage.getItem.mockReturnValue(null);

      Object.defineProperty(global, 'window', {
        value: {
          sessionStorage: mockSessionStorage,
        },
        writable: true,
      });

      const result = getExperimentSession('test-experiment', 'user-123');

      expect(result).toBeNull();
    });

    it('should return null when window is undefined', () => {
      Object.defineProperty(global, 'window', {
        value: undefined,
        writable: true,
      });

      const result = getExperimentSession('test-experiment', 'user-123');

      expect(result).toBeNull();
      expect(mockSessionStorage.getItem).not.toHaveBeenCalled();
    });
  });
});
