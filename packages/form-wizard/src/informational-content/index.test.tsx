import { render, screen } from '@testing-library/react';
import InformationalContent from './index';

describe('InformationalContent', () => {
  it('renders an InformationReview component', async () => {
    const { container } = render(
      <InformationalContent
        body={[
          {
            _modelApiKey: 'information_review',
            content: 'My son was failing Algebra on all levels',
            author: 'Shawna',
          },
        ]}
      />
    );

    expect(container).toMatchSnapshot();
    expect(screen.queryByText('My son was failing Algebra on all levels')).toBeInTheDocument();
    expect(screen.queryByText('— Shawna')).toBeInTheDocument();
  });

  it('renders an InformationGuarantee component', async () => {
    const { container } = render(
      <InformationalContent
        body={[
          {
            _modelApiKey: 'information_guarantee',
            content:
              "We're proud of our students and the improved score… better score or we'll give you your money back",
          },
        ]}
      />
    );

    expect(container).toMatchSnapshot();
    expect(
      screen.queryByText(
        "We're proud of our students and the improved score… better score or we'll give you your money back"
      )
    ).toBeInTheDocument();
  });

  it('renders an InformationIllustration component', async () => {
    const { container } = render(
      <InformationalContent
        body={[
          {
            _modelApiKey: 'information_illustration',
            content: 'We can connect you with highly vetted experts',
            illustration: {
              alt: 'Open book icon',
              filename: 'book-open.svg',
              url: 'https://llt.imgix.net/v1/1623190813-book-open.svg',
              width: 67,
              height: 66,
              customData: {},
              focalPoint: null,
            },
          },
        ]}
      />
    );

    expect(container).toMatchSnapshot();
    expect(screen.queryByText('We can connect you with highly vetted experts')).toBeInTheDocument();
    expect(screen.getByAltText('Open book icon')).toBeInTheDocument();
  });

  it('renders an InformationDidYouKnow component', async () => {
    const { container } = render(
      <InformationalContent
        body={[
          {
            _modelApiKey: 'information_did_you_know',
            content: 'Only 6% of the tutors who apply pass our rigorous vetting process.',
            illustration: 'people',
          },
        ]}
      />
    );

    expect(container).toMatchSnapshot();
    expect(
      screen.queryByText('Only 6% of the tutors who apply pass our rigorous vetting process.')
    ).toBeInTheDocument();
    expect(screen.getByAltText('people')).toBeInTheDocument();
  });

  it('renders an InformationContent component', async () => {
    const { container } = render(
      <InformationalContent
        body={[
          {
            _modelApiKey: 'information_content',
            content:
              'INFORMATION: Content with bullets\n\n*  Mock tutoring sessions\n*  Extensive interviews\n*  Thorough background checks',
          },
        ]}
      />
    );

    expect(container).toMatchSnapshot();
    const listItems = container.querySelectorAll('li');
    const listItemsText = Array.from(listItems).map((item) => item.textContent);
    expect(listItemsText).toContain('Mock tutoring sessions');
    expect(listItemsText).toContain('Extensive interviews');
  });

  it('renders an InformationContent component', async () => {
    const { container } = render(
      <InformationalContent
        body={[
          {
            _modelApiKey: 'information_image',
            image: {
              alt: 'Test alt',
              filename: 'tutor-padding.png',
              url: 'https://llt.imgix.net/v1/1675977074-tutor-padding.png',
              width: 446,
              height: 350,
              customData: {},
              focalPoint: { x: 0.5, y: 0.5 },
            },
          },
        ]}
      />
    );

    expect(container).toMatchSnapshot();
    expect(screen.getByAltText('Test alt')).toBeInTheDocument();
  });
});
