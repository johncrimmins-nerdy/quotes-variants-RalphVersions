import { mockEnv } from '@nrdy-marketing-engine/mock-env';
import newrelic from 'newrelic';
import getBrowserTimingHeader from './get-browser-timing-header';

jest.mock('newrelic', () => ({ getBrowserTimingHeader: jest.fn() }));

describe('getBrowserTimingHeader', () => {
  it('adds newrelic browser timing header to page props', async () => {
    jest.spyOn(newrelic, 'getBrowserTimingHeader').mockReturnValue('server-side');

    const output = await getBrowserTimingHeader();
    expect(newrelic.getBrowserTimingHeader).toHaveBeenCalled();
    expect(output).toEqual('server-side');
  });
});
