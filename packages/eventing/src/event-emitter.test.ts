import EventEmitter from './event-emitter';

describe('EventEmitter', () => {
  it('allows pub/sub', () => {
    const callback = jest.fn();
    const emitter = new EventEmitter();
    const subscriber = emitter.subscribe('HANDLED', callback);

    // nothing is listening to this event
    emitter.emit('NOT_HANDLED');
    expect(callback).not.toHaveBeenCalled();

    // one subscriber is listening to this event
    emitter.emit('HANDLED');
    expect(callback).toHaveBeenCalledTimes(1);

    // unsubscribe so we will not receive any more events
    subscriber.unsubscribe();
    callback.mockClear();

    emitter.emit('HANDLED');
    expect(callback).not.toHaveBeenCalled();
  });
});
