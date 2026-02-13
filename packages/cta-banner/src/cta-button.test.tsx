import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import CTAButton from './cta-button';

const showFirstLeadFormMock = jest.fn();

jest.mock('@nrdy-marketing-engine/use-show-first-lead-form', () => ({
  useShowFirstLeadForm: jest.fn(() => ({
    showFirstLeadForm: showFirstLeadFormMock,
  })),
}));

describe('@nrdy-marketing-engine/use-show-first-lead-form', () => {
  const originalScrollIntoView = window.HTMLElement.prototype.scrollIntoView;
  afterEach(() => {
    jest.clearAllMocks();
    Object.defineProperty(window.HTMLElement.prototype, 'scrollIntoView', {
      configurable: true,
      enumerable: false,
      value: originalScrollIntoView,
      writable: true,
    });
  });

  it('Renders CTA button', async () => {
    render(<CTAButton action="scroll" ctaText="Get started" href="" target="#something" />);
    expect(screen.getByText('Get started')).toBeInTheDocument();
  });

  it('Renders CTA button with link', async () => {
    render(
      <CTAButton
        action="link"
        ctaText="Get started"
        href="http://www.varsitytutors.com"
        target=""
      />
    );
    expect(screen.getByText('Get started').closest('a')).toHaveAttribute(
      'href',
      'http://www.varsitytutors.com'
    );
  });

  it('Execute function scrollWindowToTarget on click', async () => {
    const buttonEvent = userEvent.setup();
    let scrollIntoViewMock = jest.fn();
    Object.defineProperty(window.HTMLElement.prototype, 'scrollIntoView', {
      configurable: true,
      enumerable: false,
      value: scrollIntoViewMock,
      writable: true,
    });

    render(
      <>
        <CTAButton action="scroll" ctaText="Get started" href="" target="#something" />
        <div id="something"></div>
      </>
    );

    const button = screen.getByText('Get started');
    await buttonEvent.click(button);

    expect(scrollIntoViewMock).toBeCalled();
  });

  it('Calls showFirstLeadForm when click on CTA with leadform action', async () => {
    const buttonEvent = userEvent.setup();
    render(<CTAButton action="leadform" ctaText="Get started" href="" target="" />);
    const button = screen.getByText('Get started');
    await buttonEvent.click(button);

    expect(showFirstLeadFormMock).toHaveBeenCalled();
  });
});
