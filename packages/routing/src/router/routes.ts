import type { Route } from '../../@types/types';

/**
 * This defines the list of routes that we can either rewrite or add x-nsp-slug headers to.
 * They are listed in order of priority.
 *
 * Certain named groups can be used in the match regex, and will be used for special purposes:
 *
 *  - `slug`: The NSP slug of the page, used to automatically fetch data from NSP.
 *  - `intl`: The optional internationalization prefix of the page, flags a page as supporting /ca, /ca/fr, or /gb.
 *  - `locale`: The locale of the page, used to automatically fetch locale data from VTWA.
 *  - `subject`: The subject of the page, used to automatically fetch subject data from VTWA.
 *
 * (In order to satisfy eslint alphabetical order, leave a blank line between groups of
 * routes you want to prioritize.)
 */
const routes: Record<string, Route> = {
  // single pages
  accessibility: {
    match: /^\/(?<slug>accessibility)$/,
    rewrite: '/nsp/call-now',
  },
  classes: {
    match: /^\/(?<slug>classes\/.*)$/,
    rewrite: '/nsp/call-now',
  },
  district: {
    match: /^\/(?<slug>district(\/.+)?)\/?$/,
    rewrite: '/nsp/district',
  },
  freemiumUpgrade: {
    match: /^\/(?<slug>freemium-upgrade.*)$/,
    rewrite: '/nsp/call-now',
  },
  futureQuote: {
    match: /^\/(nme\/)?(?<slug>future-quote.*)$/,
    rewrite: '/future-quote',
  },
  guarantee: {
    match: /^(?<intl>\/ca|\/ca\/fr|\/gb)?\/(?<slug>guarantee)$/,
    rewrite: '/nsp/call-now',
  },
  memberships: {
    match: /^\/(?<slug>memberships(\/.+)?)\/?$/,
    rewrite: '/nsp/seo',
  },
  privacy: {
    match: /^\/(?<slug>privacy)$/,
    nspModel: 'page',
    rewrite: '/nsp/seo',
  },
  reviews: {
    match: /^(?<intl>\/ca|\/ca\/fr|\/gb)?\/(?<slug>reviews)$/,
    rewrite: '/nsp/seo',
  },
  thankyou: {
    match: /^\/(?<slug>contacts\/marketing\/thank-you-nme)$/,
    rewrite: '/nsp/seo',
  },
  yourRecommendation: {
    match: /^\/(?<slug>your-recommendation)$/,
    rewrite: '/nsp/call-now',
  },

  // ppc regex routes
  ppc_TutoringLocation: {
    match: /^(\/nme)?\/(?<folder>us|en(?:-\w+)?)?\/(?<type>tutoring)-(?<locale>\w+)$/,
    nspSlug: 'ppc',
    rewrite: '/ppc-pages/$1/$2',
  },
  ppc_sat: {
    match:
      /^(\/nme)?\/(?<folder>us|en(?:-\w+)?)?\/(?:(?<locale>(?:\w+-)?\w+)-)?(?<subject>sat)-(?<type>\w+)$/,
    nspSlug: 'ppc-sat',
    rewrite: '/ppc-pages/$1/$2',
  },
  ppcGeneral: {
    match:
      /^(\/nme)?\/(?<folder>us|en(?:-\w+)?)?\/(?:(?<locale>(?:\w+-)?\w+)-)?(?<subject>\w+)-(?<type>\w+)$/,
    nspSlug: 'ppc',
    rewrite: '/ppc-pages/$1/$2',
  },

  // hotmath
  hotmath: {
    match: /^\/hotmath\/(?<slug>hotmath_help\/.+)(\/index)?(\.html)?$/,
    nspModel: 'hotmath_page',
  },

  // practice-tests
  practiceTests: {
    match: /^\/(?<slug>\w+-practice-tests)$/,
    rewrite: '/practice-tests',
  },

  // nme test pages not covered by routes above
  nme: {
    match: /^\/nme(?:\/(?<intl>ca|gb))?(?:\/(?<slug>[\w\/\-]+))?\/?$/,
    rewrite: '/nsp/seo',
  },

  // gallery complex regex routes
  subjectGallery: {
    match: /^(?<intl>\/ca|\/ca\/fr|\/gb)?\/(?<subject>\w+)-tutors$/,
    nspSlug: ':subject-tutors',
    rewrite: '/gallery-pages/subject-tutors/$subject',
  },
  intlLight: {
    match: /^\/(?<locale>\w+(?:-\w+)?)\/(?<subject>\w+)-tutors$/,
    nspSlug: 'intl-light',
    rewrite: '/gallery-pages/international-subject-tutors/$locale/$subject',
  },
  membershipEnroll: {
    match: /^\/(?<slug>membership\/enroll)\/[\w\/\-]+\/?$/,
  },
  membershipPages: {
    match: /^\/(?<slug>membership\/[\w\/\-]+)\/?$/,
  },

  unauthenticatedHomepage: {
    match: /^(\/(ca(\/fr)?|gb)?)?$|^\/homepage(\/(ca(\/fr)?|gb)?)?$/,
    nspSlug: 'unauthenticated-homepage-nme',
    rewrite: '/unauthenticated-homepage',
  },
};

export default routes;
