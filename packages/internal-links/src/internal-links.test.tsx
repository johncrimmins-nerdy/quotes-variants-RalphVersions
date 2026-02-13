import '@testing-library/jest-dom';
import { render } from '@testing-library/react';

import InternalLinks from './internal-links';
import { InternalLink } from '../@types/schema';

describe('<InternalLinks />', () => {
  const internalLinks: InternalLink[] = [
    {
      link: 'https://www.varsitytutors.com/algebra-tutors-phoenix-AZ',
      label: 'Algebra Tutors in Phoenix',
    },
    {
      link: 'https://www.varsitytutors.com/aLgEbrA-tuVors-LasVegAs-Nv',
      label: 'Algebra Tutors in Las Vegas',
    },
    {
      link: 'HTTPS://WWW.VARSITYTUTORS.COM/SAT-TUTORS-SANDIEGO-NV',
      label: 'Algebra Tutors in San Diego',
    },
  ];
  const internalLinkProps = {
    internalLinks,
    title: 'Mock Internal Links',
  };

  it('outputs the internal Link labels, href links in the proper casing, and applies delimiter', () => {
    const { getByText, getByLabelText } = render(<InternalLinks {...internalLinkProps} />);

    internalLinks.forEach((link) => {
      const hrefOfLinkOnDocument = getByLabelText(`Link to ${link.label}`).getAttribute('href');

      expect(getByText(link.label)).toBeInTheDocument();
      expect(hrefOfLinkOnDocument).toEqual(link.link.toLocaleLowerCase());
    });
  });
});
