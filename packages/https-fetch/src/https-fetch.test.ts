import { request } from 'https';
import httpsFetch from './https-fetch';

jest.mock('https', () => ({
  request: jest.fn(() => ({
    on: jest.fn(),
    write: jest.fn(),
    end: jest.fn(),
  })),
}));

const mockRequest = request as jest.Mock;

describe('httpsFetch', () => {
  const testUrl = 'https://api.example.com';
  const testOptions = { method: 'POST' };
  const testBody = { data: 'test' };
  const consoleDebug = console.debug;

  beforeEach(() => {
    console.debug = jest.fn();
  });

  afterEach(() => {
    jest.clearAllMocks();
    console.debug = consoleDebug;
  });

  it('makes a successful request', async () => {
    const testData = { success: true };
    mockRequest.mockImplementation((_opts, callback) => {
      const res = {
        statusCode: 200,
        on: function (event: string, eventCallback: Function) {
          if (event === 'data') eventCallback(Buffer.from(JSON.stringify(testData)));
          if (event === 'end') eventCallback();
        },
      };
      callback(res as any);
      return {
        on: jest.fn(),
        write: jest.fn(),
        end: jest.fn(),
      };
    });

    const data = await httpsFetch(testUrl, testOptions, testBody);

    expect(data).toEqual(testData);
    expect(mockRequest).toHaveBeenCalled();
  });

  it('rejects on request error', async () => {
    const testError = new Error('Request error');
    mockRequest.mockImplementation(() => {
      return {
        on: function (event: string, eventCallback: Function) {
          if (event === 'error') eventCallback(testError);
        },
        write: jest.fn(),
        end: jest.fn(),
      };
    });

    await expect(httpsFetch(testUrl, testOptions, testBody)).rejects.toThrow(testError);
    expect(mockRequest).toHaveBeenCalled();
  });

  it('rejects on API error', async () => {
    const testData = { error: 'Response error' };
    mockRequest.mockImplementation((_opts, callback) => {
      const res = {
        statusCode: 500,
        on: function (event: string, eventCallback: Function) {
          if (event === 'data') eventCallback(Buffer.from(JSON.stringify(testData)));
          if (event === 'end') eventCallback();
        },
      };
      callback(res as any);
      return {
        on: jest.fn(),
        write: jest.fn(),
        end: jest.fn(),
      };
    });

    await expect(httpsFetch(testUrl, testOptions, testBody)).rejects.toThrow('Response error');
    expect(mockRequest).toHaveBeenCalled();
  });

  it('rejects on any error', async () => {
    mockRequest.mockImplementation((_opts, callback) => {
      const res = {
        statusCode: 500,
        on: function (event: string, eventCallback: Function) {
          if (event === 'data') eventCallback(Buffer.from('<div>This is not JSON</div>'));
          if (event === 'end') eventCallback();
        },
      };
      callback(res as any);
      return {
        on: jest.fn(),
        write: jest.fn(),
        end: jest.fn(),
      };
    });

    await expect(httpsFetch(testUrl, testOptions, testBody)).rejects.toThrow(
      '<div>This is not JSON</div>'
    );
    expect(mockRequest).toHaveBeenCalled();
  });

  it('logs debug messages to console', async () => {
    process.env.DEBUG = '1';

    const testData = { success: true };
    mockRequest.mockImplementation((_opts, callback) => {
      const res = {
        statusCode: 200,
        on: function (event: string, eventCallback: Function) {
          if (event === 'data') eventCallback(Buffer.from(JSON.stringify(testData)));
          if (event === 'end') eventCallback();
        },
      };
      callback(res as any);
      return {
        on: jest.fn(),
        write: jest.fn(),
        end: jest.fn(),
      };
    });

    await httpsFetch(testUrl, testOptions, testBody);
    expect(console.debug).toHaveBeenCalledTimes(4);
  });
});
