import '@testing-library/jest-dom';
import { render } from '@testing-library/react';
import VideoItem from './video-item';

describe('BladeLevel Component', () => {
  it('should render', async () => {
    const { container } = render(
      <VideoItem
        height="100px"
        title="title"
        url="https://www.example.com/v1/path/to/video.mov"
        width="100px"
      />
    );
    expect(container.firstChild).toMatchSnapshot();
  });
});
