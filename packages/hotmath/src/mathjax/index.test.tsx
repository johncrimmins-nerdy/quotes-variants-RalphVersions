import { render } from '@testing-library/react';
import Mathjax from '.';

describe('<Mathjax>', () => {
  it('renders and formats mathjax', () => {
    window['MathJax'] = { typeset: jest.fn() };
    render(<Mathjax />);
    expect(window['MathJax'].typeset).toHaveBeenCalled();
    // we cannot test presence of a script because NextJS does not render one due to its lazy-load nature
  });
});
