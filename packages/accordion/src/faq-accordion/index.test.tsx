import { fireEvent, render, waitFor } from '@testing-library/react';
import FaqAccordion from '.';

describe('<FaqAccordion />', () => {
  it('renders correctly', () => {
    const { container } = render(<FaqAccordion query_string="mockFaqQueryString" />);

    expect(container).toMatchSnapshot();
  });

  it('renders an controlled accordion if fully_expandable is false', () => {
    const { getByRole } = render(
      <FaqAccordion fully_expandable={false} query_string="mockFaqQueryString" />
    );

    expect(getByRole('button', { name: 'What is the meaning of life?' })).toHaveAttribute(
      'aria-expanded',
      'false'
    );
    fireEvent.click(getByRole('button', { name: 'What is the meaning of life?' }));

    // ensure the accordion get's opened
    waitFor(() => {
      expect(getByRole('button', { name: 'What is the meaning of life?' })).toHaveAttribute(
        'aria-expanded',
        'true'
      );
    });

    // check for a second accordion
    expect(
      getByRole('button', { name: 'what happens when the universe alingns?' })
    ).toHaveAttribute('aria-expanded', 'false');
    fireEvent.click(getByRole('button', { name: 'what happens when the universe alingns?' }));

    waitFor(() => {
      // ensure the previously opened accordion is closed
      expect(getByRole('button', { name: 'What is the meaning of life?' })).toHaveAttribute(
        'aria-expanded',
        'false'
      );
      expect(
        getByRole('button', { name: 'what happens when the universe alingns?' })
      ).toHaveAttribute('aria-expanded', 'true');
    });
  });

  it('renders an uncontrolled accordion', () => {
    const { getByRole } = render(<FaqAccordion query_string="mockFaqQueryString" />);

    expect(getByRole('button', { name: 'What is the meaning of life?' })).toHaveAttribute(
      'aria-expanded',
      'false'
    );
    fireEvent.click(getByRole('button', { name: 'What is the meaning of life?' }));

    waitFor(() => {
      expect(getByRole('button', { name: 'What is the meaning of life?' })).toHaveAttribute(
        'aria-expanded',
        'true'
      );
    });

    // check for a second accordion
    expect(
      getByRole('button', { name: 'what happens when the universe alingns?' })
    ).toHaveAttribute('aria-expanded', 'false');
    fireEvent.click(getByRole('button', { name: 'what happens when the universe alingns?' }));

    waitFor(() => {
      // ensure the previously opened accordion stayed opened
      expect(getByRole('button', { name: 'What is the meaning of life?' })).toHaveAttribute(
        'aria-expanded',
        'true'
      );
      expect(
        getByRole('button', { name: 'what happens when the universe alingns?' })
      ).toHaveAttribute('aria-expanded', 'true');
    });
  });
});
