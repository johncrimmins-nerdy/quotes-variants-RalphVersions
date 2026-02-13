import { Button } from '@nrdy-marketing-engine/button';
import '@testing-library/jest-dom';
import { render } from '@testing-library/react';
import ButtonBlock from './button-block';

jest.mock('@nrdy-marketing-engine/button', () => ({ Button: 'vt-button' }));

describe('Buttons Component', () => {
  it('should render when no buttons and children are passed', async () => {
    const { container } = render(<ButtonBlock />);
    expect(container.firstChild).toMatchSnapshot();
  });

  it('returns button components when buttons are passed', async () => {
    const buttons = [
      { text: 'Test Button 1', variant: 'primary' },
      { text: 'Test Button 2', variant: 'primary' },
    ];
    const { container } = render(<ButtonBlock buttons={buttons} className="buttons" />);
    expect(container.firstChild).toMatchSnapshot();
    const result = container.querySelectorAll('vt-button');
    expect(result.length).toEqual(2);
    expect(container.querySelectorAll('vt-button')[0]).toHaveAttribute('text', 'Test Button 1');
    expect(container.querySelectorAll('vt-button')[1]).toHaveAttribute('text', 'Test Button 2');
  });

  it('returns children when children are passed', async () => {
    const children = [
      <Button key={0} text="Test Button 1" />,
      <Button key={1} text="Test Button 2" />,
    ];
    const { container } = render(<ButtonBlock className="test-button">{children}</ButtonBlock>);
    expect(container.firstChild).toMatchSnapshot();
    const result = container.querySelectorAll('vt-button');
    expect(result.length).toEqual(2);
    expect(container.querySelectorAll('vt-button')[0]).toHaveAttribute('text', 'Test Button 1');
    expect(container.querySelectorAll('vt-button')[1]).toHaveAttribute('text', 'Test Button 2');
  });

  it('returns with empty class name when center is false', async () => {
    const buttons = [
      { text: 'Test Button 1', variant: 'primary' },
      { text: 'Test Button 2', variant: 'primary' },
    ];
    const { container } = render(<ButtonBlock buttons={buttons} center={false} />);
    expect(container.firstChild).toMatchSnapshot();
    expect(container.querySelectorAll('.text-center').length).toEqual(0);
  });
});
