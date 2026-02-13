# Form Context

Provides form context without requiring all the libraries of a form itself.

### How to use it

Call the useContext hook with the form context.


```
import { FormContext } from '@nrdy-marketing-engine/form-wizard';

  ...

  const { value } = useContext(FormContext);

  return (
    <div>
      ...
    </div>
  );
}

export default Button;
```

## Panel Context
provides panel metaprops context for any child components to consume.

### How to use it
call the useContext hook with the panel context


```
import { PanelContext } from '@nrdy-marketing-engine/form-wizard';

  ...

  const { value } = useContext(PanelContext);

  return (
    <div>
      ...
    </div>
  );
}

export default Button;
```