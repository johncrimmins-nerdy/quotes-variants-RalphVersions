import { mockEnv } from '@nrdy-marketing-engine/mock-env';
import '@testing-library/jest-dom';
import { render } from '@testing-library/react';
import Gtm from './gtm';

describe('Gtm Component', () => {
  describe('With gtm id', () => {
    mockEnv({ NEXT_PUBLIC_GOOGLE_TAG_MANAGER_ID: '1' });

    it('renders gtm with required data attribute', async () => {
      const data = {
        data: {
          description: 'Test description',
          subject: 'Test subject',
          phone_number: 'Test phone number',
        },
      };
      const gtm = render(<Gtm data={data} />);
      expect(gtm).toMatchSnapshot();
    });
  });

  describe('without gtm id', () => {
    it('gtm does not render', async () => {
      const gtm = render(<Gtm data={{}} />);

      expect(gtm.container).toBeEmptyDOMElement();
    });
  });
});
