import '@testing-library/jest-dom';
import { render } from '@testing-library/react';
import ClassBlock from './class-block';

describe('ClassBlock Component', () => {
  const columnClasses = 'col-span-4 md:col-span-8 xl:col-span-12';

  it('should render class information', async () => {
    const { container } = render(<ClassBlock />);
    expect(container.children.length).toEqual(6);
  });

  it('should render class schedule summary with fequency, duration and class size', async () => {
    const { container } = render(<ClassBlock />);
    expect(container.children[0].className).toEqual(`class-schedule-summary ${columnClasses}`);
    expect(container.children[0].children.length).toEqual(3);
    expect(container.children[0].children[0].className).toEqual('class-frequency');
    expect(container.querySelectorAll('.class-frequency svg').length).toEqual(1);
    expect(container.children[0].children[1].className).toEqual('class-duration');
    expect(container.querySelectorAll('.class-duration svg').length).toEqual(1);
    expect(container.children[0].children[2].className).toEqual('class-size');
    expect(container.querySelectorAll('.class-size svg').length).toEqual(1);
  });

  it('should render total sessions and sessions per week wihin frquency', async () => {
    const { container } = render(
      <ClassBlock scheduleSummaryFrequency={4} scheduleSummaryWeeks={2} />
    );
    expect(container.querySelector('.class-frequency')).toMatchSnapshot();
  });

  it('should render session duration', async () => {
    const { container } = render(<ClassBlock />);
    expect(container.querySelector('.class-duration')).toMatchSnapshot();
  });

  it('should render class size', async () => {
    const { container } = render(<ClassBlock />);
    expect(container.querySelector('.class-size')).toMatchSnapshot();
  });

  it('should render class includes list', async () => {
    const { container } = render(<ClassBlock classIncludesList={[<li key="li">mock class</li>]} />);
    expect(container.querySelector('.class-includes-list')).toMatchSnapshot();
  });

  it('should render class full description', async () => {
    const { container } = render(<ClassBlock fullDescription="mock description" />);
    expect(container.querySelector('.class-full-description')).toMatchSnapshot();
  });

  it('should render class about list', async () => {
    const { container } = render(<ClassBlock classTypeList={['mock class type list']} />);
    expect(container.querySelector('.class-about-list')).toMatchSnapshot();
  });

  it('should render class recommendations', async () => {
    const { container } = render(<ClassBlock />);
    expect(container.querySelector('.class-recommendations')).toMatchSnapshot();
  });

  it('should render class reviews', async () => {
    const { container } = render(<ClassBlock />);
    expect(container.querySelector('.class-reviews')).toMatchSnapshot();
  });
});
