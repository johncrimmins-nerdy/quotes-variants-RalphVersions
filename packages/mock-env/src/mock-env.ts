/**
 * Allows to override environment variables for the duration of the current jest block
 */
export default function mockEnv(env: Record<string, string>) {
  const originalEnv = process.env;

  beforeEach(() => {
    jest.resetModules();
    process.env = { ...originalEnv, ...env };
  });

  afterEach(() => {
    process.env = originalEnv;
  });
}
