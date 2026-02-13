import {
  getBranches,
  getMaxRoute,
  getSubBranches,
  processGoToAction,
  terminatingStep,
} from './branches';
import branchesFixture from './branches.fixture.json';

describe('getMaxRoute', () => {
  it('returns the length of the longest branch', () => {
    const branches = [
      [
        { _modelApiKey: 'action_go_to', stepNameTo: 'stepName1' },
        { _modelApiKey: 'action_go_to', stepNameTo: 'stepName2' },
        { _modelApiKey: 'action_go_to', stepNameTo: 'stepName3' },
      ],
      [
        { _modelApiKey: 'action_go_to', stepNameTo: 'stepName1' },
        { _modelApiKey: 'action_go_to', stepNameTo: 'stepName2' },
        { _modelApiKey: 'panel_interstitial' },
      ],
      [{ _modelApiKey: 'step' }],
    ];
    const stack = [{ _modelApiKey: 'step' }];
    expect(getMaxRoute(branches, stack)).toBe(1);
  });

  it('returns the lengt of the longest current branch', () => {
    const branches = [
      [
        { _modelApiKey: 'panel_multiple_choce', stepName: 'start' },
        { _modelApiKey: 'panel_multiple_choce', stepName: 'middle' },
        { _modelApiKey: 'panel_multiple_choce', stepName: 'end' },
      ],
      [
        { _modelApiKey: 'panel_multiple_choce', stepName: 'start' },
        { _modelApiKey: 'panel_multiple_choce', stepName: 'middle' },
        { _modelApiKey: 'panel_interstitial', stepName: 'interstitial' },
        { _modelApiKey: 'panel_interstitial', stepName: 'interstitial' },
        { _modelApiKey: 'panel_interstitial', stepName: 'interstitial' },
        { _modelApiKey: 'panel_multiple_choce', stepName: 'end' },
        { _modelApiKey: 'panel_multiple_choce', stepName: 'extra' },
      ],
    ];

    const stack = [
      { _modelApiKey: 'panel_multiple_choce', stepName: 'start' },
      { _modelApiKey: 'panel_multiple_choce', stepName: 'middle' },
      { _modelApiKey: 'panel_multiple_choce', stepName: 'end' },
    ];
    expect(getMaxRoute(branches, stack)).toBe(4);
  });
});

describe('getBranches', () => {
  it('returns all possible branches', () => {
    const branches = getBranches(branchesFixture.steps);
    expect(branches).toEqual(branchesFixture.result);
  });

  it('returns and empty array if there is a potential infinite recursion', () => {
    expect(getBranches(branchesFixture.alotofsteps)).toEqual([]);
  });
});

describe('terminatingStep', () => {
  it('returns true if the step is a redirection terminating step', () => {
    const step = { _modelApiKey: 'action_redirect', conditions: [] };
    expect(terminatingStep(step)).toBe(true);
  });

  it('returns true if the step does not have buttons or controls', () => {
    const step = { _modelApiKey: 'step' };
    expect(terminatingStep(step)).toBe(true);
  });

  it('returns false if the step is not a terminating step', () => {
    const step = { _modelApiKey: 'action_go_to', stepNameTo: 'stepName' };
    expect(terminatingStep(step)).toBe(false);
  });
});

describe('processGoToAction', () => {
  it('returns an error if the current branch length is greater than 30', () => {
    const step = { _modelApiKey: 'step', stepNameTo: 'stepName' };
    const steps = [{ _modelApiKey: 'step', stepName: 'stepName' }];
    const currentBranch = new Array(31).fill({});
    expect(() => processGoToAction(step, steps, currentBranch)).toThrow(RangeError);
  });
});

describe('getSubBranches', () => {
  it('returns an empty array if branchIndex is -1', () => {
    const steps = [{ _modelApiKey: 'step', stepName: 'stepName' }];
    expect(getSubBranches(steps, -1, [])).toEqual([]);
  });
});
