import '@testing-library/jest-dom';
import { render } from '@testing-library/react';
import ComponentGroup from './component-group';
import * as translateBackgroundStyle from './translate-background-style';

describe('ComponentGroup Component', () => {
  beforeEach(() => {
    jest.spyOn(translateBackgroundStyle, 'default').mockReturnValue('bg-gray-100');
  });

  it('should render', async () => {
    const { container } = render(
      <ComponentGroup>
        <div />
      </ComponentGroup>
    );
    expect(container.firstChild).toMatchSnapshot();
  });

  it('should render when spaced is false', async () => {
    const { container } = render(
      <ComponentGroup spaced={false}>
        <div />
      </ComponentGroup>
    );
    expect(container.firstChild).toMatchSnapshot();
  });
});
