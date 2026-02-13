import { Button } from '@nrdy-marketing-engine/button';
import { EventEmitterContext } from '@nrdy-marketing-engine/eventing';
import useThemeContext from '@nrdy-marketing-engine/theming/src/use-theme-context';
import { findByText, getByText, queryByText, render } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useContext } from 'react';
import NspContainerProvider from './nsp-container-provider';

jest.mock('@nrdy-marketing-engine/theming/src/use-theme-context', () =>
  jest.fn().mockReturnValue({ theme: {}, changeTheme: () => {} })
);

jest.mock('@nrdy-marketing-engine/theming', () => ({
  useUnderlay: jest.fn(() => 'light'),
  screens: { xl: '1280px' },
}));
const useThemeContextMock = useThemeContext as jest.MockedFunction<typeof useThemeContext>;

// scrollIntoView is not supported in JSDom so we mock it
Element.prototype.scrollIntoView = jest.fn();

jest.mock('next/dynamic', () => ({
  __esModule: true,
  default: () =>
    function MockDynamic() {
      const eventEmitter = useContext(EventEmitterContext);
      return <button onClick={() => eventEmitter.emit('CLOSE_FORM')}>Stop</button>;
    },
}));

describe('Section', () => {
  it('renders content by default', async () => {
    const { container } = render(
      <NspContainerProvider>
        <div>Content</div>
      </NspContainerProvider>
    );

    expect(getByText(container, 'Content')).toBeTruthy();
  });

  it('listens for events to start and stop the form', async () => {
    const changeTheme = jest.fn();
    useThemeContextMock.mockReturnValue({ changeTheme, theme: {} } as any);

    const { container } = render(
      <NspContainerProvider>
        <Button text="Start" trigger="get-started" />
      </NspContainerProvider>
    );

    // open form
    await userEvent.click(await findByText(container, 'Start'));
    expect(await findByText(container, 'Stop')).toBeTruthy();
    expect(queryByText(container, 'Start')).not.toBeInTheDocument();

    // close form
    await userEvent.click(await findByText(container, 'Stop'));
    expect(await findByText(container, 'Start')).toBeTruthy();
    expect(queryByText(container, 'Stop')).not.toBeInTheDocument();

    // we changed theme twice
    expect(changeTheme).toHaveBeenCalledTimes(2);
  });
});
