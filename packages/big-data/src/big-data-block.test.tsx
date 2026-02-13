import { render } from '@testing-library/react';
import BigDataBlock from './big-data-block';

describe('<BigDataBlock />', () => {
  it('renders big data block element with the proper elements', () => {
    const props = {
      value: '200,000+',
      content: 'hours of certs + license tutoring',
    };
    const { container, getByText } = render(<BigDataBlock {...props} />);

    expect(getByText(props.value)).toBeInTheDocument();
    expect(getByText(props.content)).toBeInTheDocument();
    expect(container).toMatchSnapshot();
  });
});
