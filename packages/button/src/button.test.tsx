import { EventEmitter, EventEmitterContext } from '@nrdy-marketing-engine/eventing';
import '@testing-library/jest-dom';
import { fireEvent, getByText, render, waitFor } from '@testing-library/react';
import Button from './button';
import { CLICK, OPEN_FORM } from './use-button';

describe('Button Component', () => {
  it('should render', () => {
    render(<Button text="Test Button" />);
  });

  it('should render with the text', () => {
    const { container } = render(<Button text="Test Button" />);
    expect(container.querySelectorAll('button').length).toEqual(1);
    expect(getByText(container, 'Test Button')).toBeVisible();
    expect(container.firstChild).toMatchSnapshot();
  });

  it('should render with class and primary variant as default', () => {
    const { container } = render(
      <Button className="button-class" text="Test Button" variant="secondary" />
    );
    expect(container.querySelectorAll('button').length).toEqual(1);
    expect(container.firstChild).toMatchSnapshot();
  });

  it('has different styles', () => {
    expect(render(<Button variant="secondary">Secondary</Button>)).toMatchSnapshot();
    expect(render(<Button loading>Loading</Button>)).toMatchSnapshot();
  });

  it('has different styles for v2', () => {
    expect(
      render(
        <Button v2Theme={true} variant="secondary">
          Secondary
        </Button>
      )
    ).toMatchSnapshot();
  });

  it('emits events', () => {
    const onClickHandler = jest.fn();
    const clickEventHandler = jest.fn();
    const startFormEventHandler = jest.fn();

    const emitter = new EventEmitter();
    const clickSubscription = emitter.subscribe(CLICK, clickEventHandler);
    const startFormSubscription = emitter.subscribe(OPEN_FORM, startFormEventHandler);

    const { container } = render(
      <EventEmitterContext.Provider value={emitter}>
        <Button onClick={onClickHandler} text="Test Button" trigger="get-started" />
      </EventEmitterContext.Provider>
    );

    fireEvent.click(container.firstChild);
    expect(onClickHandler).toHaveBeenCalled();
    expect(clickEventHandler).toHaveBeenCalled();
    expect(startFormEventHandler).toHaveBeenCalled();

    clickSubscription.unsubscribe();
    startFormSubscription.unsubscribe();
  });
});

describe('Button Link', () => {
  it('wraps button in a link when href is available & it sends you where the link is', async () => {
    const { getByRole } = render(<Button href="http://www.example.com" text="Test Button" />);
    const linkButton = getByRole('link', { name: 'Test Button' });

    expect(linkButton).toBeVisible();
    fireEvent.click(linkButton);

    waitFor(() => {
      expect(global.window.location.href).toContain('http://www.example.com');
    });
  });
});

describe('Button target', () => {
  window.HTMLDivElement.prototype.scrollIntoView = jest.fn();

  it('does a scrollIntoView of the target on ids', async () => {
    const { getByText } = render(
      <>
        <Button target="#target" text="Test Button" />
        <div id="target">target</div>
      </>
    );

    fireEvent.click(getByText('Test Button'));

    expect(window.HTMLDivElement.prototype.scrollIntoView).toHaveBeenCalledWith({
      behavior: 'smooth',
      block: 'center',
    });
  });

  it('does a scrollIntoView of the target on classes', () => {
    const { getByText } = render(
      <>
        <Button target=".target" text="Test Button" />
        <div className="target">target</div>
      </>
    );

    fireEvent.click(getByText('Test Button'));

    expect(window.HTMLDivElement.prototype.scrollIntoView).toHaveBeenCalledWith({
      behavior: 'smooth',
      block: 'center',
    });
  });
});
