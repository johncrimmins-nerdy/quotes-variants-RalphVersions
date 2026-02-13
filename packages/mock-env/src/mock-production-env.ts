import mockEnv from './mock-env';

export default function mockProductionEnv(otherEnv: Record<string, string> = {}) {
  mockEnv({ NODE_ENV: 'production', ...otherEnv });
}
