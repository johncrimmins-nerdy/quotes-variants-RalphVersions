# Use Show First Leadform

Hook to trigger the display of the first leadform.

It will show the leadform that lives inside of the div container with a `data-container-key="0"` and an `id`, and it has a button with an attribute `data-trigger="get-started"`.

If it's not found this hook will not trigger.

**Example**:
```jsx
import { useShowFirstLeadForm } from '@nrdy-marketing-engine/use-show-first-lead-form';

const Component = () => {
  const someOnClickHandler = () => {
    showFirstLeadForm();
  }

  ...

  return (<div className={classes}>Component</div>);
}
```