import Tracking from '@nrdy-marketing-engine/organic/app/components/tracking';
import '@testing-library/jest-dom';
import { fireEvent, render, waitFor } from '@testing-library/react';
import { track } from './track';

jest.mock('./track');
const mockTrack = track as jest.MockedFunction<typeof track>;

describe('page load tracking', () => {
  it('listens for the page load and calls tracker', async () => {
    render(<Tracking />);
    await waitFor(() => fireEvent.load(window));

    expect(mockTrack).toHaveBeenCalledWith('loaded', { target: 'page' });
  });
});
