import Tracking from '@nrdy-marketing-engine/organic/app/components/tracking';
import '@testing-library/jest-dom';
import { fireEvent, render, waitFor } from '@testing-library/react';
import * as track from './track';

describe('scroll tracking', () => {
  it('listens for after scroll events', async () => {
    render(
      <>
        <Tracking />
        <div data-testid="div">
          <div style={{ height: '2000px' }}>Body</div>
          <div style={{ height: '2000px' }}>footer</div>
        </div>
      </>
    );
    const trackerSpy = jest.spyOn(track, 'track');

    fireEvent.scroll(window, { target: { scrollY: 500 } });

    await waitFor(() => {
      expect(trackerSpy).toHaveBeenCalledWith('scroll', { label: 'scrollPct', value: '-0.65' });
    });
  });
});
