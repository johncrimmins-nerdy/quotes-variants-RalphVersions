import { Button } from '@nrdy-marketing-engine/button';
import TextInput from '@nrdy-marketing-engine/form-wizard/src/form-input/text-input';
import Tracking from '@nrdy-marketing-engine/organic/app/components/tracking';
import '@testing-library/jest-dom';
import { fireEvent, render, waitFor } from '@testing-library/react';
import * as track from './track';

describe('click tracking', () => {
  it('listens for click events on the button elements', async () => {
    const { getByRole } = await render(
      <>
        <Tracking />
        <Button text="click tracking button" />
      </>
    );
    const trackerSpy = jest.spyOn(track, 'track');
    const button = getByRole('button', { name: 'click tracking button' });

    fireEvent.click(button);

    await waitFor(() => expect(trackerSpy).toHaveBeenCalled());
  });
});

describe('on blur', () => {
  it('listens for on blur events on the input elements', async () => {
    const trackerSpy = jest.spyOn(track, 'track');
    const { getByRole } = await render(
      <>
        <Tracking />
        <TextInput onInput={() => {}} onNext={() => {}} text="test label" type="text" />
      </>
    );
    const inputField = getByRole('textbox', { name: 'test label' });

    fireEvent.focus(inputField);
    fireEvent.blur(inputField);

    await waitFor(() => expect(trackerSpy).toHaveBeenCalled());
  });
});
