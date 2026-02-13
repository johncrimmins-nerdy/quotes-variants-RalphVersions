import '@testing-library/jest-dom';
import { fireEvent, render, screen } from '@testing-library/react';
import Navigation from './navigation';

jest.mock('use-onclickoutside', () => jest.fn());

const mockMenu: NavigationMenu = {
  navigation: {
    home: {
      text: 'Home',
      href: '/',
    },
    about: {
      text: 'About',
      href: '/about',
      items: [
        {
          text: 'Team',
          href: '/team',
        },
        {
          text: 'Careers',
          href: '/careers',
        },
      ],
    },
  },
};

const mockSetBlade = jest.fn();
const mockToggleBlade = jest.fn();

describe('Navigation Component', () => {
  it('renders navigation items', () => {
    render(
      <Navigation
        className="test-class"
        currentBlade=""
        menu={{ ...mockMenu }}
        setBlade={mockSetBlade}
        toggleBlade={mockToggleBlade}
      />
    );

    expect(screen.getByText('Home')).toBeInTheDocument();
    expect(screen.getByText('About')).toBeInTheDocument();
    expect(screen.getByText('Careers')).toBeInTheDocument();
  });

  it('renders when there are no items', () => {
    const emptyMenu: NavigationMenu = {
      navigation: {
        home: {
          text: 'Home',
          href: '/',
        },
        about: {
          text: 'About',
          href: '/about',
          items: [],
        },
      },
    };

    render(
      <Navigation
        className="test-class"
        currentBlade=""
        menu={emptyMenu}
        setBlade={mockSetBlade}
        toggleBlade={mockToggleBlade}
      />
    );

    const aboutLink = screen.getByText('About');
    fireEvent.mouseEnter(aboutLink);

    expect(screen.getByText('Home')).toBeInTheDocument();
    expect(screen.getByText('About')).toBeInTheDocument();
    expect(screen.queryByText('Team')).not.toBeInTheDocument();
    expect(screen.queryByText('Careers')).not.toBeInTheDocument();
    expect(mockSetBlade).toHaveBeenCalledWith('');
  });

  it('opens submenu on hover', () => {
    render(
      <Navigation
        className="test-class"
        currentBlade=""
        menu={mockMenu}
        setBlade={mockSetBlade}
        toggleBlade={mockToggleBlade}
      />
    );

    const aboutLink = screen.getByText('About');
    fireEvent.mouseEnter(aboutLink);

    expect(mockSetBlade).toHaveBeenCalledWith('About');
  });
});
