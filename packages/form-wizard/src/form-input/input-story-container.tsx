import { useState } from 'react';

/** Wraps input stories in a container that allows input changes to be tracked. */
function InputStoryContainer({ Component, ...props }) {
  const [value, setValue] = useState(props.value || '');
  /* istanbul ignore next */
  function handleInput(value) {
    props.onInput(value);
    setValue(value);
  }

  return <Component {...props} onInput={handleInput} value={value} />;
}

export default InputStoryContainer;
