import { findByText, render } from '@testing-library/react';
import HtmlContainer from './html-container';

describe('HtmlContainer', () => {
  it('renders content', async () => {
    const { container } = render(<HtmlContainer content="<h1>Hello world!</h1>" />);

    expect(container).toMatchSnapshot();
    expect(await findByText(container, 'Hello world!')).toBeInTheDocument();
  });
});
