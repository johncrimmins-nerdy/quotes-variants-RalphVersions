import { internalLinksMock } from '@test/mocks/vtwa/internal-links-mock';
import '@testing-library/jest-dom';
import { render, waitFor } from '@testing-library/react';
import fetch from 'jest-fetch-mock';
import LinkContainers from './link-containers';

describe('<LinkContainers />', () => {
  it('renders internal links fetched from VTWA', async () => {
    fetch.mockResponse(JSON.stringify({ data: internalLinksMock }));
    const { getByText } = render(<LinkContainers links={internalLinksMock} />);

    await waitFor(() => {
      expect(getByText('Location-Only pages')).toBeInTheDocument();
      expect(getByText('Seattle Tutors')).toBeInTheDocument();

      expect(getByText('Subject-Only pages')).toBeInTheDocument();
      expect(getByText('Math Tutors')).toBeInTheDocument();

      expect(getByText('Location-Subject pages')).toBeInTheDocument();
      expect(getByText('Seattle Math Tutors')).toBeInTheDocument();
    });
  });
});
