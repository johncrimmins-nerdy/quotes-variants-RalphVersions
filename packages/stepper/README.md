# Stepper

Stepper component to signal what step is being shows in the UI

Prop    | Type | Description
--------|------|--------
initialStep | integer | initial value of the active step
initialTotalSteps | integer | amount of steps that are in the stepper

```tsx
  import { Stepper } from '@nrdy-marketing-engine/stepper';

  <Stepper initialStep={1} initialTotalSteps={4} />
```

The stepper listens to events being sent, so you can trigger it at any time via the `useUpdateStepper` hook.

```tsx
function MyComponent() {
  const { setStep } = useUpdateStepper();

  return <button onClick={() => setStep(3)}>Move step</button>
}
```
