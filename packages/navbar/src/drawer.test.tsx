import { fireEvent, render, waitFor } from '@testing-library/react';
import { act } from 'react-dom/test-utils';
import Drawer from './drawer';
import { en } from './navbar/vt_organic_navbar.en.yml';
const { vt_organic_navbar: menu } = en;

describe('Drawer', () => {
  it('should render', async () => {
    const { container } = await render(<Drawer isOpen menu={menu} onCloseDrawer={() => {}} />);
    expect(container).toMatchSnapshot();
  });

  it('listens for close event', async () => {
    const onCloseDrawer = jest.fn();
    const { getByLabelText } = await render(
      <Drawer isOpen menu={menu} onCloseDrawer={onCloseDrawer} />
    );
    act(() => {
      const closeBtn = getByLabelText('Close menu');
      closeBtn.click();
    });
    expect(onCloseDrawer).toHaveBeenCalled();
  });

  it('renders and update move on clicking the drawer item', async () => {
    const { container, getAllByText } = await render(
      <Drawer isOpen menu={menu} onCloseDrawer={() => {}} />
    );
    const academicItem = await waitFor(() => getAllByText('Academic')[0]);

    fireEvent.click(academicItem);
    expect(container).toMatchSnapshot();
  });

  it('renders and update move on clicking the back button', async () => {
    const { container, getAllByText, getAllByLabelText } = await render(
      <Drawer isOpen menu={menu} onCloseDrawer={() => {}} />
    );
    const academicItem = await waitFor(() => getAllByText('Academic')[0]);
    const backItem = await waitFor(() => getAllByLabelText('Back')[0]);

    fireEvent.click(academicItem);
    fireEvent.click(backItem);
    expect(container).toMatchSnapshot();
  });
});
