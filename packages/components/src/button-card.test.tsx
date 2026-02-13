import { buildSimpleStructuredText } from '@nrdy-marketing-engine/structured-text';
import { getByText, render } from '@testing-library/react';
import ButtonCard from './button-card';

describe('ButtonCard', () => {
  it('renders a button card', async () => {
    const { container } = render(<ButtonCard href="/">Test</ButtonCard>);
    expect(getByText(container, 'Test')).toBeTruthy();
  });

  it('can have structured content', async () => {
    const { container } = render(
      <ButtonCard content={buildSimpleStructuredText('Test')} href="/" />
    );
    expect(getByText(container, 'Test')).toBeTruthy();
  });
});
