import { render } from '@testing-library/react';
import AppsBar from './apps-bar';

describe('AppsBar', () => {
  it('renders <AppsBar />', async () => {
    const { container } = render(<AppsBar />);
    expect(container).toMatchSnapshot();
  });

  it('render apple store link', () => {
    const { getByTitle } = render(<AppsBar />);
    expect(getByTitle('Varsity Tutors Learning Tools App on Apple App Store')).toBeInTheDocument();
  });

  it('render iBooks link', () => {
    const { getByTitle } = render(<AppsBar />);
    expect(getByTitle('Varsity Tutors Study Guide eBooks on iBooks')).toBeInTheDocument();
  });

  it('renders google play link', () => {
    const { getByTitle } = render(<AppsBar />);
    expect(
      getByTitle('Varsity Tutors Learning Tools App on Google Play Store')
    ).toBeInTheDocument();
  });
});
