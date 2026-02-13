import { render } from '@testing-library/react';
import EventEmitter from './event-emitter';
import EventEmitterContext from './event-emitter-context';

describe('EventEmitterContext', () => {
  it('is a context', () => {
    render(
      <EventEmitterContext.Provider value={new EventEmitter()}>
        <div>Ok</div>
      </EventEmitterContext.Provider>
    );
  });
});
