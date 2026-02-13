import { mockProductionEnv } from '@nrdy-marketing-engine/mock-env';
import { getByText, render } from '@testing-library/react';
import { buildStructuredText, content } from '../fixtures/structured-text';
import StructuredText from './structured-text';

const contentWithUnknownBlock = buildStructuredText({
  blocks: [],
  children: [
    {
      type: 'paragraph',
      children: [
        {
          type: 'span',
          value: 'For more information, contact Varsity Tutors.',
        },
      ],
    },
    {
      item: '122432306',
      type: 'block',
    },
  ],
});

describe('StructuredText', () => {
  it('renders NSP structured text', async () => {
    const { container } = render(<StructuredText content={content} />);
    expect(container.querySelector('h2').textContent).toEqual('Did you know?');
    expect(container.querySelectorAll('button.bg-primary').length).toEqual(1);
  });

  it('fixes missing blocks', async () => {
    const { container } = render(<StructuredText content={contentWithUnknownBlock} />);
    expect(getByText(container, 'For more information, contact Varsity Tutors.')).toBeTruthy();
    expect(getByText(container, '[ unsupported_block ]')).toBeTruthy();
  });

  describe('on production', () => {
    mockProductionEnv();

    it('does not render unsupported blocks', async () => {
      const { container } = render(<StructuredText content={contentWithUnknownBlock} />);
      expect(getByText(container, 'For more information, contact Varsity Tutors.')).toBeTruthy();
      expect(() => getByText(container, '[ unsupported_block ]')).toThrow();
    });
  });
});
