import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import Heading from './heading';

describe('Heading Component', () => {
  it('should render when children is a string and does not include the character ^', async () => {
    const { container } = render(<Heading>Test</Heading>);
    expect(container.firstChild).toMatchSnapshot();
    expect(container.querySelectorAll('h3').length).toEqual(1);
    expect(screen.getByText('Test')).toBeInTheDocument();
  });

  it('should render when children is a string and includes the character ^', async () => {
    const { container } = render(<Heading>Test ^ Heading</Heading>);
    expect(container.firstChild).toMatchSnapshot();
    expect(container.querySelectorAll('span').length).toEqual(1);
    expect(container.querySelectorAll('h3').length).toEqual(1);
    expect(container.querySelector('span').textContent).toEqual('Test');
    expect(screen.getByText('Test')).toBeInTheDocument();
    expect(screen.getByText('Heading')).toBeInTheDocument();
  });

  it('should render when children is not a String', async () => {
    const { container } = render(
      <Heading>
        <div>Test</div>
      </Heading>
    );
    expect(container.firstChild).toMatchSnapshot();
    expect(container.querySelectorAll('h3').length).toEqual(1);
    expect(screen.getByText('Test')).toBeInTheDocument();
  });

  it('should appropriate levels', async () => {
    const { container } = render(
      <Heading level={2}>
        <div>Test</div>
      </Heading>
    );
    expect(container.firstChild).toMatchSnapshot();
    expect(container.querySelectorAll('h2').length).toEqual(1);
  });

  it('should render nothing when children is undefined', async () => {
    const { container } = render(<Heading />);
    expect(container.firstChild).toBeNull();
  });
});
