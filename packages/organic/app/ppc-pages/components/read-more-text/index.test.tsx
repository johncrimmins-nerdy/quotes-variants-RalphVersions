import { StructuredTextProps } from '@nrdy-marketing-engine/structured-text/@types/schema';
import { fireEvent, render, screen } from '@testing-library/react';
import ReadmeMoreText from '.';
import { mockCms } from '../../__fixtures__/ppc-pages';

const readmeMoreTextProps = mockCms.nmePage.body[3] as StructuredTextProps;

describe('<ReadmeMoreText />', () => {
  it('initially shows the "Expand to Read More" text', () => {
    render(<ReadmeMoreText {...readmeMoreTextProps} />);

    expect(screen.getByText('Expand to Read More')).toBeInTheDocument();
    expect(screen.queryByText('Work with an exceptional tutor')).not.toBeInTheDocument();
  });

  it('expands to show StructuredText component on click', () => {
    render(<ReadmeMoreText {...readmeMoreTextProps} />);

    const expandLink = screen.getByText('Expand to Read More');
    fireEvent.click(expandLink);

    expect(screen.getByText('Work with an exceptional tutor')).toBeInTheDocument();
  });

  it('hides the "Expand to Read More" text after expansion', () => {
    render(<ReadmeMoreText {...readmeMoreTextProps} />);

    const expandLink = screen.getByText('Expand to Read More');
    fireEvent.click(expandLink);

    expect(screen.queryByText('Expand to Read More')).not.toBeInTheDocument();
  });
});
