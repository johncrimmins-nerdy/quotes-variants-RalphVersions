import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import GridLayout from './grid-layout';

describe('Grid Component', () => {
  it('should render', async () => {
    const { container } = render(<GridLayout className="gap-6">This is a test</GridLayout>);
    expect(container.firstChild).toMatchSnapshot();
    expect(screen.getByText('This is a test').className).toEqual(
      'gap-6 grid gap-4 md:gap-6 justify-center grid-cols-mobile px-6 md:grid-cols-md lg:grid-cols-lg xl:grid-cols-xl'
    );
  });
});
