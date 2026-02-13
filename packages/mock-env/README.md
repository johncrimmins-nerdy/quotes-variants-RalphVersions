# Mock Env

Allows a jest group to mock the environment variables.

```js
import { mockEnv, mockProductionEnv } from '@nrdy-marketing-engine/mock-env';

describe('in debug', () => {
  mockEnv({ DEBUG: '1' });

  it('does debug stuff', () => {
    ...
  });
});

describe('in production', () => {
  mockProductionEnv();

  it('does production stuff', () => {
    ...
  });
});
```
