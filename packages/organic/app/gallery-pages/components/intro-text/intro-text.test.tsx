import { render, screen } from '@testing-library/react';
import { mockCms } from '../../__fixtures__/gallery-pages';
import IntroText from './index';

jest.mock('../mce-content', () => 'vt-mce-content');
jest.mock(
  '@nrdy-marketing-engine/call-now-banner/src/get-started-button',
  () => 'vt-get-started-button'
);

describe('<IntroText />', () => {
  const subject = 'Math';

  it('renders the subject in headings and paragraphs', () => {
    render(
      <IntroText subject={subject} subjectData={mockCms.mceContent.subjectBody}>
        <div>Child component content</div>
      </IntroText>
    );

    expect(screen.getByText(`Private ${subject} Tutoring`)).toBeInTheDocument();
    expect(document.querySelectorAll('vt-mce-content').length).toEqual(1);
    expect(document.querySelectorAll('vt-get-started-button').length).toEqual(1);
  });
});
