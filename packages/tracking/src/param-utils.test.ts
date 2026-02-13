import {
  customParams,
  domParams,
  leadFormParams,
  pageParams,
  searchParams,
  windowParams,
} from './param-utils';
// import * as paramMethods from './transform-params';

describe('windowParams', () => {
  it('return height, width, and visible elements', async () => {
    // default window size
    expect(windowParams()).toEqual({ height: 768, width: 1024, visibleElements: [] });
  });
});

describe('searchParams', () => {
  it('creates and object of search params', () => {
    const args = {
      query: 'query-str',
      filters: { filter1: 'filter' },
      page: { page1: 'nme-page' },
      result_uuids: ['uuid-1', 'uuid-2'],
    };

    expect(searchParams(args)).toEqual(args);
  });

  it('no args returns empty obj (filtered nulls)', () => {
    const args = {};

    expect(searchParams(args)).toEqual(args);
  });
});

describe('leadFormParams', () => {
  it('creates and object of lead form params', () => {
    const args = {
      leadFormName: '1',
      stepName: '2',
    };

    expect(leadFormParams(args)).toEqual({ id: '1', panel: '2' });
  });

  it('no args returns empty obj (filtered nulls)', () => {
    const args = {};

    expect(leadFormParams(args)).toEqual(args);
  });
});

describe('customParams', () => {
  it('creates and object of custom params', () => {
    const args = {
      category: 'custom-category',
      label: 'label',
      value: 1,
    };

    expect(customParams('click', args)).toEqual({ action: 'click', ...args });
  });

  it('no args returns filtered objects + defaults', () => {
    const args = {};

    expect(customParams('click', args)).toEqual({ action: 'click', category: 'nme' });
  });

  it('only accepts up to 200 characters on label, category, and value', () => {
    const args = {
      category: 'c'.repeat(201),
      label: 'a'.repeat(201),
      value: 'b'.repeat(201),
    };

    expect(customParams('click', args)).toEqual({
      action: 'click',
      category: 'c'.repeat(197).concat('...'),
      label: 'a'.repeat(197).concat('...'),
      value: 'b'.repeat(197).concat('...'),
    });
  });

  it('stringifies objects and limits to 200 characters', () => {
    const mockLongObj = {
      baz: 'qux'.repeat(20),
      flum: 'flim'.repeat(20),
      foo: 'bar'.repeat(20),
    };
    const mockSlicedStr =
      '{"baz":"quxquxquxquxquxquxquxquxquxquxquxquxquxquxquxquxquxquxquxqux","flum":"flimflimflimflimflimflimflimflimflimflimflimflimflimflimflimflimflimflimflimflim","foo":"barbarbarbarbarbarbarbarbarbar...';
    const args = { category: mockLongObj, label: mockLongObj, value: mockLongObj };

    expect(customParams('click', args)).toEqual({
      action: 'click',
      category: mockSlicedStr,
      label: mockSlicedStr,
      value: mockSlicedStr,
    });
  });

  it('only accepts category, action, label, and value as keys', () => {
    const passedInArgs = {
      category: 'custom-category',
      label: 'label',
      value: 1,
      foo: 'bar',
    };
    const { foo: _unexpectedKey, ...expected } = passedInArgs;

    expect(customParams('click', passedInArgs)).toEqual({ action: 'click', ...expected });
  });

  it('includes flagEvaluationDetail when provided', () => {
    const mockFlagDetail = {
      value: 'variant-1',
      variationIndex: 1,
      reason: { kind: 'RULE_MATCH', ruleId: 'rule-123', inExperiment: true },
    };

    const args = {
      category: 'feature-flag',
      label: 'test-flag',
      flagEvaluationDetail: mockFlagDetail,
    };

    expect(customParams('evaluation', args)).toEqual({
      action: 'evaluation',
      category: 'feature-flag',
      label: 'test-flag',
      flagEvaluationDetail: mockFlagDetail,
    });
  });
});

describe('domParams', () => {
  it('creates and object of dom params', () => {
    const args = {
      target: 'target',
      className: 'first second',
      text: 'sample text',
      dataAttributes: [{ key: 'foo', value: 'bar' }],
    };

    expect(domParams(args)).toEqual({
      target: 'target',
      classes: ['first', 'second'],
      text: 'sample text',
      data: [{ key: 'foo', value: 'bar' }],
    });
  });

  it('no args returns minimum requirement for validation', () => {
    expect(domParams({})).toEqual({ target: 'document' });
  });
});

describe('pageParams', () => {
  const args = {
    category: 'atlas',
    className: 'js-track',
    division_id: 'VT::VT',
    request_id: 'request',
    session_id: 'session',
    target: 'BUTTON',
    text: 'Click me',
    visitor_id: 'visitor',
    clientUuid: 'client-uuid',
    sessionId: 'session_id',
    userId: 'user_id',
  };

  const basePageParams = {
    divisionId: 'VT::VT',
    nspSlug: '',
    nspSlugType: '',
    sessionId: 'session',
    url: location.href,
    userAgent: navigator.userAgent,
    visitorId: 'visitor',
  };

  it('adds test values if present in args', () => {
    const currentArgs = { ...args, ab_test_experiment: 'experiment', ab_test_variant: 'variant' };

    expect(pageParams(currentArgs)).toEqual({
      ...basePageParams,
      tests: [
        {
          experimentId: 'experiment',
          variantId: 'variant',
        },
      ],
    });
  });

  it('does not add test values if not present in args', () => {
    expect(pageParams(args)).toEqual(basePageParams);
  });
});
