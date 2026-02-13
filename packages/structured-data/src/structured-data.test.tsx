import { render } from '@testing-library/react';
import StructuredData from './structured-data';

jest.mock('next/head', () => {
  return {
    __esModule: true,
    default: ({ children }: { children: Array<React.ReactElement> }) => {
      return <>{children}</>;
    },
  };
});

describe('StructuredData', () => {
  it('renders structured data', () => {
    const { container } = render(
      <StructuredData
        data={{
          '@type': 'Service',
          '@id': 'https://www.varsitytutors.com/#organization',
          url: 'https://www.varsitytutors.com',
          logo: 'https://assets2.varsitytutors.com/vt-ecom/images/basics/favicons/varsity-tutors/msapplication-tile.png',
        }}
      />
    );

    const script = container.querySelector('script');
    expect(script).toHaveAttribute('type', 'application/ld+json');
    expect(script).toHaveTextContent('https://www.varsitytutors.com/#organization');
    expect(script).toHaveTextContent('@context');
  });
});
