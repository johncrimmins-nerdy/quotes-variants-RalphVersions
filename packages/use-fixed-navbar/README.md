# Use Fixed Navbar

Hook to identify if the navbar is in a fixed position

**Example**:
```jsx
import { useFixedNavbar } from '@nrdy-marketing-engine/use-fixed-navbar';

const Component = () => {
  const isFixed = useFixedNavbar();
  const classes = isFixed = 'fixed' : '';

  ...

  return (<div className={classes}>Component</div>);
}
```