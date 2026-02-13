import '@testing-library/jest-dom';

import { fireEvent, render, screen } from '@testing-library/react';
import Avatar from './index';

jest.mock('./avatar-vt-logo.svg', () => '/logo.svg');

const testAvatarCheckmark = {
  alt: 'John Doe',
  checkmark: true,
  src: 'https://assets2.varsitytutors.com/vt-ecom/images/vt/small_group_class-1x.b43d6386.jpg',
};

const testAvatar = {
  alt: 'John Doe',
  src: 'https://assets2.varsitytutors.com/vt-ecom/images/vt/small_group_class-1x.b43d6386.jpg',
};

const testAvatarName = {
  username: 'John Doe',
};

describe('Avatar Component', () => {
  it('renders the Avatar component', async () => {
    render(<Avatar {...testAvatarCheckmark} />);
    const avatar = screen.getByAltText('John Doe');
    expect(avatar).toBeInTheDocument();
  });

  it('renders the Avatar component with a checkmark', async () => {
    render(<Avatar {...testAvatarCheckmark} />);
    const avatar = screen.getByTitle('checkmark');
    expect(avatar).toBeInTheDocument();
  });

  it('renders the Avatar component with a username', async () => {
    render(<Avatar {...testAvatarName} />);
    const avatar = screen.getByText('JD');
    expect(avatar).toBeInTheDocument();
  });

  it('handles errors', async () => {
    render(<Avatar {...testAvatar} />);
    const avatar = screen.getByAltText('John Doe');
    fireEvent.error(avatar);

    const erroredAvatar = screen.getByAltText<HTMLImageElement>('John Doe');
    expect(erroredAvatar.src).toEqual('http://localhost/logo.svg');
  });
});
