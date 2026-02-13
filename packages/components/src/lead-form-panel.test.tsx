import NspProvider from '@nrdy-marketing-engine/nsp/src/nsp-provider';
import { CmsResult } from '../../nsp/src/fetch-nsp-data';
import LeadFormPanel from './lead-form-panel';

import '@testing-library/jest-dom';
import { render } from '@testing-library/react';

jest.mock('@nrdy-marketing-engine/use-media-query', () => ({
  useMediaQuery: jest.fn().mockReturnValue([true, jest.fn()]),
}));

const nspRecord = {
  cache: 'skip',
  nmePage: {
    abTests: [],
    indexable: true,
    slug: 'leadform-test',
    body: [
      {
        __typename: 'NmeLeadPanelRecord',
      },
    ],
    seoMetadata: {
      title: 'test',
      description: 'test',
      image: null,
    },
    theme: {
      backgroundColor: {
        hex: '#FFFFFF',
      },
    },
    footer: null,
    leadForm: {
      _modelApiKey: 'lead_form',
      slug: 'test_leadform',
      showProgressBar: true,
      progressBarStyle: 'Progress Bar with Text',
      showEducationConsultant: false,
      hiddenFields: null,
      variant: 'cartoon_heads',
      colorTheme: '',
      countryCode: '',
      image: null,
      mobileImage: null,
      steps: [
        {
          _modelApiKey: 'panel_who_needs_help',
          headline: '',
          content:
            "# Award-Winning Spanish Tutors \n ## Welcome! Let's match you with the perfect tutor for Spanish\n\n ### Who needs tutoring?",
          explainer: 'test explainer',
          backButton: {
            text: 'Back',
            variant: 'link',
            trigger: 'back',
          },
          stepName: 'who_needs_help',
          nmeCentered: true,
          name: 'who_needs_help',
          choices: {
            'I do': 'I do',
            'My child': 'My child',
            'Someone else': 'Someone else',
          },
          informationalContent: null,
        },
      ],
      informationalContent: [],
      pushState: false,
    },
    navigation: null,
  },
} as CmsResult;

describe('LeadFormPanel Component', () => {
  it('renders component', async () => {
    const { container } = render(
      <NspProvider value={nspRecord}>
        <LeadFormPanel />
      </NspProvider>
    );
    expect(container).toMatchSnapshot();
  });
});
