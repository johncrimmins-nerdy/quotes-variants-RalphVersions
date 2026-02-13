import vtRequestId from '@nrdy-marketing-engine/api-fetch/src/vt-request-id';
import * as paramUtils from './param-utils';
import transformParams from './transform-params';

jest.mock('@nrdy-marketing-engine/api-fetch/src/vt-request-id');
const mockVtRequestId = vtRequestId as jest.MockedFunction<typeof vtRequestId>;

describe('transformParams', () => {
  beforeEach(() => {
    jest.spyOn(paramUtils, 'pageParams').mockReturnValue({ foo: 'page-params' });
    jest.spyOn(paramUtils, 'domParams').mockReturnValue({ foo: 'dom-params' });
    jest.spyOn(paramUtils, 'customParams').mockReturnValue({ foo: 'custom-params' });
    jest
      .spyOn(paramUtils, 'windowParams')
      .mockReturnValue({ width: 100, height: 100, visibleElements: [] });
    jest.spyOn(paramUtils, 'leadFormParams').mockReturnValue({ foo: 'lead-form-params' });
    jest.spyOn(paramUtils, 'searchParams').mockReturnValue({ foo: 'search-params' });
    mockVtRequestId.mockReturnValue('FAKE_VT_REQUEST_ID');
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('sets up object by calling all the param methods + extra args', () => {
    expect(
      transformParams('blur', {
        leadFormName: 'lead-form-id',
        request_id: 'request-id',
      })
    ).toEqual({
      customEventData: { foo: 'custom-params' },
      domEventData: { foo: 'dom-params' },
      leadFormEventData: { foo: 'lead-form-params' },
      page: { foo: 'page-params' },
      pageRequestId: 'request-id',
      window: { width: 100, height: 100, visibleElements: [] },
      course_search: { foo: 'search-params' },
    });
  });

  it('returns the defaults with an empty args', () => {
    const args = {};

    expect(transformParams('click', args)).toEqual({
      customEventData: { foo: 'custom-params' },
      domEventData: { foo: 'dom-params' },
      page: { foo: 'page-params' },
      pageRequestId: 'FAKE_VT_REQUEST_ID',
      window: { width: 100, height: 100, visibleElements: [] },
      course_search: { foo: 'search-params' },
    });
  });

  it('includes flagEvaluationDetail in customEventData when provided', () => {
    const mockFlagDetail = {
      value: 'variant-1',
      variationIndex: 1,
      reason: { kind: 'RULE_MATCH', ruleId: 'rule-123', inExperiment: true },
    };

    // Reset mocks to start clean
    jest.restoreAllMocks();

    // Set up specific mocks for this test
    jest.spyOn(paramUtils, 'pageParams').mockReturnValue({ foo: 'page-params' });
    jest.spyOn(paramUtils, 'domParams').mockReturnValue({ foo: 'dom-params' });
    jest
      .spyOn(paramUtils, 'windowParams')
      .mockReturnValue({ width: 100, height: 100, visibleElements: [] });
    jest.spyOn(paramUtils, 'leadFormParams').mockReturnValue({ foo: 'lead-form-params' });
    jest.spyOn(paramUtils, 'searchParams').mockReturnValue({ foo: 'search-params' });

    // This is the important part that needs to change
    jest.spyOn(paramUtils, 'customParams').mockReturnValue({
      foo: 'custom-params',
      flagEvaluationDetail: mockFlagDetail,
    });

    const result = transformParams('evaluation', {
      flagEvaluationDetail: mockFlagDetail,
    });

    expect(result).toEqual({
      customEventData: {
        foo: 'custom-params',
        flagEvaluationDetail: mockFlagDetail,
      },
      domEventData: { foo: 'dom-params' },
      page: { foo: 'page-params' },
      pageRequestId: 'FAKE_VT_REQUEST_ID',
      window: { width: 100, height: 100, visibleElements: [] },
      course_search: { foo: 'search-params' },
    });
  });
});
