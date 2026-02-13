import { render } from '@testing-library/react';
import Breadcrumbs from './breadcrumbs';

describe('<Breadcrumbs />', () => {
  const mockBreadCrumbs = [
    { label: 'Home', url: '/' },
    { label: 'Math', url: '/math-tutors' },
    { label: 'Cairo Math Tutors' },
  ];

  it('matches snapshot', async () => {
    const { container } = render(<Breadcrumbs breadCrumbItems={mockBreadCrumbs} />);

    expect(container).toMatchSnapshot();
  });

  it('renders all 3 breadcrumbs', async () => {
    const { container, queryAllByText } = render(<Breadcrumbs breadCrumbItems={mockBreadCrumbs} />);

    expect(container.querySelectorAll('a')).toHaveLength(3);
    expect(queryAllByText('>')).toHaveLength(2);
    expect(queryAllByText('Home')).toHaveLength(1);
    expect(queryAllByText('Math')).toHaveLength(1);
    expect(queryAllByText('Cairo Math Tutors')).toHaveLength(1);
  });
});
